import type { PrismaClient } from '@prisma/client';
import {
  AI_USE_CATEGORIES,
  ROLE_CATEGORIES,
  TOPIC_TAGS,
  WORK_DOMAIN_CATEGORIES,
} from '../../../prisma/seed';
import {
  CANONICAL_TAG_NAMES,
  SEED_GUIDES,
  SEED_NEWS,
  SEED_TOOLS,
  deriveRoles,
  refreshSearchVector,
  toTagSlug,
} from '../../../prisma/seeds/contents-seed';
import { SEED_SKILLS } from '../../../prisma/seeds/skills-seed';

function assertHttpUrl(value: string): void {
  expect(value.trim()).toBe(value);
  const parsed = new URL(value);
  expect(['http:', 'https:']).toContain(parsed.protocol);
}

describe('Seed static integrity', () => {
  const allItems = [
    ...SEED_TOOLS.map((item) => ({ kind: 'tool', ...item })),
    ...SEED_GUIDES.map((item) => ({ kind: 'guide', ...item })),
    ...SEED_NEWS.map((item) => ({ kind: 'news', ...item })),
    ...SEED_SKILLS.map((item) => ({ kind: 'skill', ...item })),
  ];
  const toolSlugs = new Set(SEED_TOOLS.map((t) => t.slug));
  const workDomainSlugs = new Set(WORK_DOMAIN_CATEGORIES.map((c) => c.slug));
  const aiUseSlugs = new Set(AI_USE_CATEGORIES.map((c) => c.slug));
  const roleSlugs = new Set(ROLE_CATEGORIES.map((c) => c.slug));

  it('has non-empty globally unique slugs across all content types', () => {
    const seen = new Set<string>();
    for (const item of allItems) {
      expect(item.slug.trim()).toBe(item.slug);
      expect(item.slug.length).toBeGreaterThan(0);
      expect(seen.has(item.slug)).toBe(false);
      seen.add(item.slug);
    }
  });

  it('uses only valid work domains and aiUses categories', () => {
    for (const item of allItems) {
      expect(item.domains.length).toBeGreaterThan(0);
      for (const domain of item.domains) {
        expect(workDomainSlugs.has(domain)).toBe(true);
      }
      expect(item.aiUses.length).toBeGreaterThan(0);
      for (const aiUse of item.aiUses) {
        expect(aiUseSlugs.has(aiUse)).toBe(true);
      }
    }
  });

  it('derives at least one valid role for every item and covers all ROLE_CATEGORIES', () => {
    const coveredRoles = new Set<string>();
    for (const item of allItems) {
      const roles = deriveRoles({
        slug: item.slug,
        title: item.title,
        summary: item.summary,
        domains: item.domains,
        aiUses: item.aiUses,
        tags: item.tags,
        difficulty: 'difficulty' in item ? item.difficulty : undefined,
        hasFreePlan: 'hasFreePlan' in item ? item.hasFreePlan : undefined,
        compatibleAgents: 'compatibleAgents' in item ? item.compatibleAgents : undefined,
        hasWebAlternative: 'webAlternative' in item ? Boolean(item.webAlternative) : undefined,
      });
      expect(roles.length).toBeGreaterThan(0);
      for (const role of roles) {
        expect(roleSlugs.has(role)).toBe(true);
        coveredRoles.add(role);
      }
    }
    expect(coveredRoles.size).toBe(roleSlugs.size);
  });

  it('has valid tool cross-references for guides and skills', () => {
    for (const guide of SEED_GUIDES) {
      for (const toolSlug of guide.recommendedToolSlugs) {
        expect(toolSlugs.has(toolSlug)).toBe(true);
      }
    }
    for (const skill of SEED_SKILLS) {
      for (const toolSlug of skill.compatibleToolSlugs) {
        expect(toolSlugs.has(toolSlug)).toBe(true);
      }
      for (const toolSlug of skill.webAlternative?.recommendedTools ?? []) {
        expect(toolSlugs.has(toolSlug)).toBe(true);
      }
    }
  });

  it('keeps TOPIC_TAGS normalized and avoids tag display-name collisions', () => {
    for (const topic of TOPIC_TAGS) {
      expect(topic.slug).toBe(toTagSlug(topic.slug));
      expect(CANONICAL_TAG_NAMES.get(topic.slug)).toBe(topic.name);
    }

    const displayBySlug = new Map<string, string>();
    for (const item of allItems) {
      for (const rawName of item.tags) {
        const slug = toTagSlug(rawName);
        expect(slug.length).toBeGreaterThan(0);
        const resolvedName = CANONICAL_TAG_NAMES.get(slug) ?? rawName;
        const prev = displayBySlug.get(slug);
        if (prev !== undefined) {
          expect(resolvedName).toBe(prev);
        } else {
          displayBySlug.set(slug, resolvedName);
        }
      }
    }
  });

  it('has valid HTTP(S) URLs for source, official, and skill repository links', () => {
    for (const item of allItems) {
      assertHttpUrl(item.sourceUrl);
    }
    for (const tool of SEED_TOOLS) {
      assertHttpUrl(tool.officialUrl);
    }
    for (const skill of SEED_SKILLS) {
      assertHttpUrl(skill.repositoryUrl);
      if (skill.sourceFileUrl) {
        assertHttpUrl(skill.sourceFileUrl);
      }
    }
  });

  it('includes skill_details fields in refreshSearchVector SQL', async () => {
    let capturedSql = '';
    const mockClient = {
      $executeRaw: jest.fn((strings: TemplateStringsArray) => {
        capturedSql = strings.join(' ');
        return Promise.resolve(1);
      }),
    } as unknown as PrismaClient;

    await refreshSearchVector(mockClient, '01900000-0000-7000-8000-000000000001');

    expect(mockClient.$executeRaw).toHaveBeenCalledTimes(1);
    expect(capturedSql).toContain('skill_details');
    expect(capturedSql).toContain('sd.overview');
    expect(capturedSql).toContain('sd.skill_slug');
    expect(capturedSql).toContain('sd.author_name');
    expect(capturedSql).toContain('sd.use_cases');
  });
});
