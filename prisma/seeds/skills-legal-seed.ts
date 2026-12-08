import {
  DifficultyLevel,
  PricingModel,
  SkillExecutionVerification,
  SkillKind,
} from '@prisma/client';

import { DEFAULT_SKILL_TOC, type SeedSkillInput } from './skills-seed';

const LEGAL_DISCLAIMER =
  '법률 자문이 아닌 참고·1차 초안 용도이며, 실제 분쟁·계약·규정 확정 전 변호사·노무사 등 전문가 검토가 필요합니다.';

export const LEGAL_SEED_SKILLS: SeedSkillInput[] = [
  {
    slug: 'mcp-korean-law',
    title: 'Korean Law MCP (법제처 원문 조회·인용 검증 MCP & 플러그인)',
    summary:
      '법제처 국가법령정보센터 Open API 42개를 10개 도구로 묶어 법령·조문·별표, 23개 판례 도메인, 신·구조문대비표 조회와 인용 검증을 지원하는 MCP 서버입니다.',
    sourceUrl: 'https://github.com/chrisryugj/korean-law-mcp',
    sourceName: 'chrisryugj/korean-law-mcp',
    isFeatured: true,
    domains: ['legal', 'research'],
    aiUses: ['search-analysis', 'writing-summary'],
    tags: ['에이전트-스킬-mcp', 'mcp', '법령검색', '판례', '인용검증'],
    skillKind: SkillKind.MCP,
    skillSlug: 'korean-law-mcp',
    authorName: 'chrisryugj',
    license: 'MIT',
    repositoryUrl: 'https://github.com/chrisryugj/korean-law-mcp',
    executionVerification: SkillExecutionVerification.SOURCE_CHECKED,
    difficulty: DifficultyLevel.PRACTICAL,
    pricingModel: PricingModel.FREE,
    compatibleAgents: ['Claude Code', 'Cursor', 'Codex', 'Antigravity'],
    overview:
      '법제처 국가법령정보센터 Open API 42개 엔드포인트를 에이전트가 쓰기 쉬운 10개 핵심 도구로 통합했습니다. 원격 MCP(https://mcp.gomdori.app/law), 로컬 CLI(npx korean-law-mcp setup), Claude Code 플러그인을 모두 지원하며, 무료 법제처 Open API 키를 입력하거나 공용 한도로 바로 시작할 수 있습니다.',
    useCases: [
      '현행 법령 조문·별표와 23개 판례 도메인(대법원·헌재·법령해석례 등)을 교차 조회할 때',
      '문서나 계약서 속 법령·판례 인용이 실제 현행 조문과 일치하는지 검증할 때',
      '개정안과 현행 조문을 대조한 신·구조문대비표가 필요할 때',
    ],
    beforeAfter: {
      beforeItems: ['AI가 존재하지 않는 조문 번호나 폐지된 판례를 그럴듯하게 지어낸다.'],
      afterItems: ['법제처 Open API 원문을 직접 조회해 조문 번호·시행일·인용 일치 여부를 검증한다.'],
    },
    workflowSteps: [
      {
        step: 1,
        title: '연결 방식 선택',
        description: '원격 MCP URL(https://mcp.gomdori.app/law), 로컬 CLI, 또는 Claude 플러그인 중 하나를 연결합니다.',
      },
      {
        step: 2,
        title: '법령·판례 조회',
        description: '법령명·사건번호·키워드로 조문 원문과 23개 판례 도메인을 검색합니다.',
      },
      {
        step: 3,
        title: '인용 검증 및 정리',
        description: '답변에 인용된 조문·판례가 실제 원문과 맞는지 교차 확인한 뒤 요약합니다.',
      },
    ],
    prerequisites: [
      {
        name: 'MCP 지원 에이전트 또는 Claude Code',
        required: true,
        description: '원격 MCP, 로컬 CLI(npx), 또는 Claude 플러그인 마켓플레이스를 지원하는 환경이 필요합니다.',
      },
      {
        name: '법제처 Open API 키 (LAW_OC)',
        required: false,
        description: '무료로 발급받아 입력하거나 비워 두고 공용 한도로 사용할 수 있습니다.',
      },
    ],
    installPrompt:
      'https://github.com/chrisryugj/korean-law-mcp 저장소의 안내에 따라 korean-law-mcp를 연결해줘.',
    installGuides: [
      {
        environment: 'claude-code',
        label: 'Claude Code 플러그인',
        steps: ['플러그인 마켓플레이스를 추가한 뒤 korean-law 플러그인을 설치합니다.'],
        command: '/plugin marketplace add chrisryugj/korean-law-mcp && /plugin install korean-law@korean-law-marketplace',
        invokeExample: '개인정보 보호법 제29조 현행 조문과 관련 시행령을 조회해줘.',
      },
      {
        environment: 'cursor',
        label: '로컬 CLI / 원격 MCP',
        steps: ['터미널에서 setup CLI를 실행하거나 원격 MCP URL(https://mcp.gomdori.app/law)을 등록합니다.'],
        command: 'npx korean-law-mcp setup',
      },
    ],
    examplePrompts: [
      {
        label: '조문 및 인용 검증',
        prompt: '근로기준법 제60조(연차 유급휴가) 현행 원문을 조회하고 아래 사내 규정 문구의 인용 오류를 검증해줘.',
      },
      {
        label: '23개 판례 도메인 검색',
        prompt: '직장 내 괴롭힘 징계 해고 정당성과 관련된 대법원 판례와 노동위원회 결정례를 찾아 요약해줘.',
      },
    ],
    expectedOutputs: [
      { order: '01', title: '법령·조문·별표 원문', description: '시행일과 조·항·호 원문이 포함된 조회 결과' },
      { order: '02', title: '인용 검증 리포트', description: '실제 원문 대비 일치·불일치·폐지 여부 확인 결과' },
    ],
    postRunChecklist: [
      '조회된 법령의 시행일과 최신 개정 이력을 국가법령정보센터(law.go.kr)에서 최종 확인합니다.',
      '공용 한도 사용 시 호출량 제한이 걸릴 수 있으므로, 빈번한 조회는 무료 LAW_OC 키 발급을 권장합니다.',
    ],
    tips: [
      '계약서 검토 플러그인(legal-kr)과 함께 연결하면 계약 조항의 법적 근거를 실제 조문으로 교차 검증할 수 있습니다.',
    ],
    cautions: LEGAL_DISCLAIMER,
    faq: [
      {
        question: 'API 키 없이도 바로 쓸 수 있나요?',
        answer: '네, 법제처 Open API 키를 비워 두고 공용 한도로 사용할 수 있으며, 무료 키를 입력하면 안정적으로 조회할 수 있습니다.',
      },
    ],
    fileStructure: ['README.md', 'src/'],
    skillMdPreview: `# korean-law-mcp
법제처 국가법령정보센터 Open API 42개를 10개 MCP 도구로 통합한 한국 법령·판례 원문 조회 및 인용 검증 서버입니다.`,
    webAlternative: {
      title: '설치 없이 국가법령정보센터 + Perplexity 활용하기',
      description: 'law.go.kr에서 조문 원문을 복사해 Claude에 붙여넣거나 Perplexity에서 site:law.go.kr로 검색해 1차 확인할 수 있습니다.',
      recommendedTools: ['perplexity', 'claude'],
    },
    toc: DEFAULT_SKILL_TOC,
    compatibleToolSlugs: ['claude', 'chatgpt', 'perplexity'],
  },
  {
    slug: 'skill-legalize-kr',
    title: 'Legalize KR (API 키 없는 법령·판례 스킬 & 로컬 MCP)',
    summary:
      'GitHub에 미러링된 한국 법령·판례·행정규칙·자치법규 데이터를 별도 API 키 발급 없이 조회하도록 안내하는 스킬과 로컬 MCP(legalize-mcp) 패키지입니다.',
    sourceUrl: 'https://github.com/legalize-kr/agent-skills',
    sourceName: 'legalize-kr/agent-skills',
    isFeatured: false,
    domains: ['legal', 'research'],
    aiUses: ['search-analysis', 'writing-summary'],
    tags: ['에이전트-스킬-mcp', '법령검색', '판례', '무키연동'],
    skillKind: SkillKind.SKILL,
    skillSlug: 'legalize-kr',
    authorName: 'legalize-kr',
    license: 'MIT',
    repositoryUrl: 'https://github.com/legalize-kr/agent-skills',
    executionVerification: SkillExecutionVerification.SOURCE_CHECKED,
    difficulty: DifficultyLevel.BEGINNER,
    pricingModel: PricingModel.FREE,
    compatibleAgents: ['Claude Code', 'Cursor', 'Codex', 'Antigravity'],
    overview:
      '국가법령정보센터 Open API 키 발급 절차 없이 즉시 한국 법령, 판례, 행정규칙, 자치법규를 조회할 수 있도록 GitHub 미러 데이터 기반 스킬과 로컬 MCP(legalize-mcp)를 제공합니다. Claude Code, Cursor, Codex, Copilot 등 주요 에이전트에 빠르게 붙일 수 있습니다.',
    useCases: [
      '공공데이터 API 키 발급 없이 바로 법령·판례 조회 환경을 세팅하고 싶을 때',
      '행정규칙(고시·훈령·예규)이나 지자체 자치법규까지 함께 찾아야 할 때',
    ],
    beforeAfter: {
      beforeItems: ['Open API 신청·승인 대기 때문에 법률 조회 자동화 시작이 지연된다.'],
      afterItems: ['npx skills 또는 uvx로 API 키 없이 즉시 법령·판례 조회 워크플로를 실행한다.'],
    },
    workflowSteps: [
      {
        step: 1,
        title: '스킬 또는 플러그인 설치',
        description: 'npx skills add 또는 Claude Code 마켓플레이스로 legalize-kr 스킬을 설치합니다.',
      },
      {
        step: 2,
        title: '법령·규칙·자치법규 조회',
        description: '법령명, 행정규칙, 자치법규, 판례 키워드로 미러링된 원문을 탐색합니다.',
      },
      {
        step: 3,
        title: '근거 조문 요약',
        description: '찾아낸 조문과 사건번호를 기준으로 실무 적용 포인트를 정리합니다.',
      },
    ],
    prerequisites: [
      {
        name: 'Node.js(npx) 또는 uvx 실행 환경',
        required: true,
        description: '스킬 설치(npx skills) 또는 로컬 MCP(legalize-mcp) 실행을 위해 필요합니다.',
      },
    ],
    installPrompt:
      'https://github.com/legalize-kr/agent-skills 저장소의 legalize-kr 스킬을 설치해줘.',
    installGuides: [
      {
        environment: 'cursor',
        label: 'Cursor / Codex / Copilot',
        steps: ['skills CLI로 legalize-kr 스킬을 설치한 뒤 법령·판례 질의를 실행합니다.'],
        command: 'npx skills add legalize-kr/agent-skills --skill legalize-kr',
        invokeExample: '전자상거래법상 청약철회 예외 사유 관련 조문과 행정규칙을 찾아 정리해줘.',
      },
      {
        environment: 'claude-code',
        label: 'Claude Code',
        steps: ['플러그인 마켓플레이스에서 legalize-kr/agent-skills를 추가해 사용합니다.'],
        command: '/plugin marketplace add legalize-kr/agent-skills',
      },
    ],
    examplePrompts: [
      {
        label: '법령 + 자치법규 조회',
        prompt: '식품위생법 시행규칙 및 서울특별시 관련 자치법규에서 영업신고 변경 요건을 찾아줘.',
      },
    ],
    expectedOutputs: [
      { order: '01', title: '법령·행정규칙·자치법규 원문', description: '미러 데이터에서 조회한 조문 및 출처' },
    ],
    postRunChecklist: [
      'GitHub 미러 동기화 시점에 따라 최근 며칠 내 공포된 개정안은 law.go.kr에서 최신 여부를 한 번 더 확인합니다.',
    ],
    tips: [
      'API 키가 필요 없어 팀 내 비개발자 PC나 테스트 환경에 빠르게 배포할 때 유리합니다.',
    ],
    cautions: LEGAL_DISCLAIMER,
    faq: [
      {
        question: 'API 키를 전혀 발급받지 않아도 되나요?',
        answer: '네, GitHub에 미러링된 데이터를 사용하므로 별도 API 키 발급 없이 바로 조회할 수 있습니다.',
      },
    ],
    fileStructure: ['README.md'],
    skillMdPreview: `# legalize-kr
API 키 없이 GitHub 미러 데이터로 한국 법령·판례·행정규칙·자치법규를 조회하는 스킬 및 로컬 MCP입니다.`,
    webAlternative: {
      title: '설치 없이 국가법령정보센터 + Claude 활용하기',
      description: '국가법령정보센터(law.go.kr)에서 법령·자치법규를 직접 검색한 뒤 본문을 Claude에 붙여넣어 요약할 수 있습니다.',
      recommendedTools: ['claude', 'perplexity'],
    },
    toc: DEFAULT_SKILL_TOC,
    compatibleToolSlugs: ['claude', 'chatgpt', 'perplexity'],
  },
  {
    slug: 'plugin-legal-kr',
    title: 'Legal KR (한국법 계약서·약관 리스크 검토 플러그인)',
    summary:
      '약관규제법·민법·상법과 자체 플레이북(legal.local.md)을 기준으로 계약서 조항을 분석해 GREEN / YELLOW / RED 리스크 판정을 내리는 Claude Code 플러그인입니다.',
    sourceUrl: 'https://github.com/cholhwanjung/legal-kr',
    sourceName: 'cholhwanjung/legal-kr',
    isFeatured: true,
    domains: ['legal', 'docs-reports'],
    aiUses: ['search-analysis', 'writing-summary'],
    tags: ['에이전트-스킬-mcp', '계약서검토', '약관검토', '리스크판정'],
    skillKind: SkillKind.PLUGIN,
    skillSlug: 'legal-kr',
    authorName: 'cholhwanjung',
    license: 'MIT',
    repositoryUrl: 'https://github.com/cholhwanjung/legal-kr',
    executionVerification: SkillExecutionVerification.SOURCE_CHECKED,
    difficulty: DifficultyLevel.PRACTICAL,
    pricingModel: PricingModel.FREE,
    compatibleAgents: ['Claude Code'],
    overview:
      '용역·공급·비밀유지(NDA)·이용약관 등 한국 계약 문서를 약관규제법·민법·상법 기준과 사내 플레이북(legal.local.md)으로 점검합니다. 조항별 리스크를 GREEN / YELLOW / RED로 분류하고 수정 문구 대안을 제시하며, korean-law-mcp와 함께 연결하면 실제 조문·판례 교차 확인도 가능합니다.',
    useCases: [
      '외주 용역계약서·NDA·서비스 이용약관에서 일방적 면책이나 과도한 위약금 등 독소 조항을 1차 선별할 때',
      '사내 법무 기준(legal.local.md)을 반영해 팀마다 일관된 계약 검토 체크리스트를 돌릴 때',
    ],
    beforeAfter: {
      beforeItems: ['계약서를 처음부터 끝까지 감으로 읽느라 독소 조항이나 누락 특약을 놓친다.'],
      afterItems: ['조항별 GREEN/YELLOW/RED 판정, 근거 법령 포인트, 수정 제안 문구를 표로 받아본다.'],
    },
    workflowSteps: [
      {
        step: 1,
        title: '플러그인 및 플레이북 준비',
        description: 'legal-kr 플러그인을 설치하고 필요 시 프로젝트 루트에 legal.local.md 사내 기준을 작성합니다.',
      },
      {
        step: 2,
        title: '조항별 리스크 분석',
        description: '/legal-kr:review-contract-kr 명령으로 계약서의 지체상금·책임제한·해지·IP 귀속 조항을 점검합니다.',
      },
      {
        step: 3,
        title: '수정안 반영 및 법무 전달',
        description: 'YELLOW/RED 조항의 수정 문구 대안을 정리해 법무팀이나 상대방 협상 자료로 활용합니다.',
      },
    ],
    prerequisites: [
      {
        name: 'Claude Code',
        required: true,
        description: 'Claude Code 플러그인 슬래시 커맨드(/legal-kr:review-contract-kr) 환경에서 동작합니다.',
      },
      {
        name: 'korean-law-mcp (선택 연동)',
        required: false,
        description: '함께 연결하면 검토 중 인용하는 민법·상법·약관규제법 조문과 판례를 원문으로 교차 검증할 수 있습니다.',
      },
    ],
    installPrompt:
      'https://github.com/cholhwanjung/legal-kr 저장소의 legal-kr 플러그인을 설치해줘.',
    installGuides: [
      {
        environment: 'claude-code',
        label: 'Claude Code 플러그인',
        steps: ['legal-kr 플러그인을 설치한 뒤 계약서 파일 경로를 지정해 검토 명령을 실행합니다.'],
        invokeExample: '/legal-kr:review-contract-kr ./contracts/service-agreement.md',
      },
    ],
    examplePrompts: [
      {
        label: '용역계약서 독소 조항 검토',
        prompt: '첨부한 용역계약서를 약관규제법·민법·상법 기준으로 검토해 GREEN/YELLOW/RED 리스크와 수정 대안을 정리해줘.',
      },
    ],
    expectedOutputs: [
      { order: '01', title: '조항별 리스크 판정표', description: 'GREEN / YELLOW / RED 등급 및 위험 사유 요약' },
      { order: '02', title: '협상·수정 문구 제안', description: '불리한 조항을 완화하기 위한 대체 문구 초안' },
    ],
    postRunChecklist: [
      '계약서에 포함된 당사자명·단가·기밀정보는 외부 전송 전 마스킹하거나 사내 승인 환경에서 실행합니다.',
      'RED/YELLOW 판정 조항은 반드시 법무 담당자 또는 변호사 검토를 거쳐 확정합니다.',
    ],
    tips: [
      '사내에서 반복 협상하는 기준(예: 손해배상 상한 100%, 관할 법원 서울중앙지방법원)을 legal.local.md에 적어두면 검토 정확도가 크게 올라갑니다.',
    ],
    cautions: LEGAL_DISCLAIMER,
    faq: [
      {
        question: 'korean-law-mcp 없이 단독으로도 쓸 수 있나요?',
        answer: '네, 단독으로 계약서 리스크 판정이 가능하며 korean-law-mcp를 함께 연결하면 조문·판례 원문 교차 확인까지 이어집니다.',
      },
    ],
    fileStructure: ['README.md'],
    skillMdPreview: `# legal-kr
약관규제법·민법·상법 및 자체 플레이북(legal.local.md) 기준으로 계약서를 GREEN/YELLOW/RED로 검토하는 Claude Code 플러그인입니다.`,
    webAlternative: {
      title: '설치 없이 NotebookLM / Claude로 계약서 1차 점검하기',
      description: '계약서 PDF를 NotebookLM이나 Claude에 올리고 조항 번호 인용을 강제해 핵심 리스크 표를 추출할 수 있습니다.',
      recommendedTools: ['notebooklm', 'claude'],
      guideSlug: 'guide-contract-proposal-review',
    },
    toc: DEFAULT_SKILL_TOC,
    compatibleToolSlugs: ['claude', 'notebooklm'],
  },
  {
    slug: 'skill-korean-privacy-terms',
    title: 'Korean Privacy & Terms (개인정보처리방침·이용약관 생성 스킬)',
    summary:
      '개인정보보호법·약관규제법·전자상거래법 기준으로 웹 서비스의 개인정보처리방침, 이용약관, 쿠키 배너, 동의 모달 초안을 생성하는 한국 특화 스킬입니다.',
    sourceUrl: 'https://github.com/NomaDamas/k-skill',
    sourceName: 'NomaDamas/k-skill',
    isFeatured: false,
    domains: ['legal', 'docs-reports'],
    aiUses: ['writing-summary', 'automation-workflow'],
    tags: ['에이전트-스킬-mcp', 'k-skill', '개인정보처리방침', '이용약관'],
    skillKind: SkillKind.SKILL,
    skillSlug: 'korean-privacy-terms',
    authorName: 'NomaDamas / K-Skill',
    license: 'MIT',
    repositoryUrl: 'https://github.com/NomaDamas/k-skill',
    sourceFileUrl: 'https://github.com/NomaDamas/k-skill/blob/main/korean-privacy-terms/SKILL.md',
    executionVerification: SkillExecutionVerification.SOURCE_CHECKED,
    difficulty: DifficultyLevel.BEGINNER,
    pricingModel: PricingModel.FREE,
    compatibleAgents: ['Claude Code', 'Codex', 'Antigravity', 'Cursor'],
    overview:
      '신규 웹 서비스나 SaaS 출시 시 필요한 개인정보처리방침, 서비스 이용약관, 쿠키 배너 및 필수·선택 동의 UI 초안을 개인정보보호법·약관규제법·전자상거래법 체크리스트에 맞춰 빠르게 생성합니다. Next.js 등 웹 프로젝트 코드베이스에 바로 통합할 수 있습니다.',
    useCases: [
      'SaaS·쇼핑몰·커뮤니티 런칭 전 개인정보처리방침과 이용약관 초안이 필요할 때',
      '수집 항목·보유 기간·위탁업체 목록에 맞춘 회원가입 동의 모달과 쿠키 배너를 구현할 때',
    ],
    beforeAfter: {
      beforeItems: ['타사 약관을 그대로 복사하다가 수집 항목·위탁사·법령 용어가 실제 서비스와 어긋난다.'],
      afterItems: ['서비스의 실제 수집 항목과 결제·위탁 구조를 반영한 방침·약관·동의 UI 초안을 생성한다.'],
    },
    workflowSteps: [
      {
        step: 1,
        title: '스킬 설치',
        description: 'k-skill에서 korean-privacy-terms 스킬을 설치합니다.',
      },
      {
        step: 2,
        title: '서비스 정보 입력',
        description: '수집 개인정보 항목, 제3자 제공·위탁 여부, 유료 결제·청약철회 조건을 전달합니다.',
      },
      {
        step: 3,
        title: '문서 및 동의 UI 생성',
        description: '개인정보처리방침·이용약관 마크다운과 동의 체크박스/쿠키 배너 컴포넌트를 생성합니다.',
      },
    ],
    prerequisites: [
      {
        name: '스킬 지원 에이전트 & k-skill 환경',
        required: true,
        description: 'NomaDamas/k-skill의 korean-privacy-terms 스킬이 설치된 환경에서 동작합니다.',
      },
    ],
    installPrompt:
      'https://github.com/NomaDamas/k-skill 저장소의 korean-privacy-terms 스킬을 설치해줘.',
    installGuides: [
      {
        environment: 'claude-code',
        label: 'Skills CLI / Claude Code',
        steps: ['k-skill에서 korean-privacy-terms 스킬을 설치한 뒤 서비스 조건을 입력합니다.'],
        command: 'npx --yes skills add NomaDamas/k-skill --skill korean-privacy-terms -g',
        invokeExample: '/korean-privacy-terms B2B SaaS 웹서비스용 개인정보처리방침과 회원가입 동의 모달 초안을 만들어줘.',
      },
    ],
    examplePrompts: [
      {
        label: '개인정보처리방침 초안',
        prompt: '이메일·닉네임·결제기록을 수집하고 Toss Payments에 결제를 위탁하는 웹 서비스의 개인정보처리방침 초안을 써줘.',
      },
      {
        label: '이용약관 + 동의 UI',
        prompt: '월간 구독 유료 플랜이 포함된 서비스의 이용약관과 필수·선택 동의 체크박스 문구를 정리해줘.',
      },
    ],
    expectedOutputs: [
      { order: '01', title: '개인정보처리방침·이용약관 초안', description: '법정 필수 기재 항목이 반영된 문서' },
      { order: '02', title: '동의 모달·쿠키 배너 코드', description: '필수/선택 동의 분리가 반영된 UI 초안' },
    ],
    postRunChecklist: [
      '실제 수집 항목, 보유·이용 기간, 개인정보 보호책임자(CPO) 연락처, 수탁사 명단이 실제 운영과 일치하는지 검수합니다.',
      '유료 결제·정기구독·환불 규정은 전자상거래법 기준에 맞는지 전문가 확인 후 게시합니다.',
    ],
    tips: [
      'korean-law-search 스킬과 함께 쓰면 개인정보보호법 최신 개정 조문(예: 제30조 처리방침 기재사항)을 확인하며 문서를 다듬을 수 있습니다.',
    ],
    cautions: LEGAL_DISCLAIMER,
    faq: [
      {
        question: '생성된 약관을 그대로 서비스에 게시해도 되나요?',
        answer: '실제 사업 구조·수집 항목·결제 방식에 따라 법적 책임이 달라지므로, 생성된 초안을 바탕으로 전문가 최종 검토 후 게시하는 것을 권장합니다.',
      },
    ],
    fileStructure: ['korean-privacy-terms/SKILL.md'],
    skillMdPreview: `---
name: korean-privacy-terms
description: Generate Korean privacy policy, terms of service, cookie banner, and consent modal compliant with PIPA and Korean e-commerce laws.
license: MIT
---
# korean-privacy-terms`,
    webAlternative: {
      title: '설치 없이 개인정보포털 표준양식 + Claude 활용하기',
      description: '개인정보포털(privacy.go.kr)의 표준 개인정보처리방침 작성지침을 참고해 Claude에게 서비스 항목별 초안 정리를 요청할 수 있습니다.',
      recommendedTools: ['claude', 'chatgpt'],
    },
    toc: DEFAULT_SKILL_TOC,
    compatibleToolSlugs: ['claude', 'chatgpt', 'cursor'],
  },
];
