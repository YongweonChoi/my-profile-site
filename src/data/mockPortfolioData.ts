/*
 * 주의: 이 파일의 이름, 연락처, 경력, 프로젝트, 성과 수치는 모두 화면 구성을 위한 샘플 데이터다.
 * 배포하기 전에 실제 정보로 교체해야 한다.
 */
import type {
  CareerEntry,
  Language,
  Localized,
  PostingTrace,
  Profile,
  Project,
  Strength,
  TechLayer,
  UiText,
} from '../types/portfolio';

const CAREER_START_YEAR = 2008;
const YEARS_OF_EXPERIENCE = 18;

export const profile: Profile = {
  name: { ko: '홍길동', en: 'Gildong Hong' },
  role: {
    ko: '시니어 풀스택 엔지니어, 엔터프라이즈 아키텍트',
    en: 'Senior full-stack engineer and enterprise architect',
  },
  headline: {
    ko: '화면의 클릭 한 번이 맞는 전표가 되기까지 설계합니다',
    en: 'I design the path from a single click to a ledger that balances',
  },
  summary: {
    ko: 'ERP와 회계·세무 엔진의 도메인 규칙을 Java/Spring Boot, Python, React/TypeScript, SAP ABAP Cloud 위에서 운영 가능한 아키텍처로 만듭니다.',
    en: 'I turn the rules of ERP, accounting and tax engines into operable architecture on Java/Spring Boot, Python, React/TypeScript and SAP ABAP Cloud.',
  },
  careerStartYear: CAREER_START_YEAR,
  yearsOfExperience: YEARS_OF_EXPERIENCE,
  email: 'your.email@example.com',
  githubUrl: 'https://github.com/your-github-id',
};

export const postingTrace: PostingTrace = {
  title: {
    ko: '매입 송장 한 건의 처리 경로 (예시)',
    en: 'How one purchase invoice is posted (example)',
  },
  steps: [
    {
      id: 'ui',
      layer: 'React / TypeScript',
      action: { ko: '송장 1,100,000원 입력', en: 'Invoice of KRW 1,100,000 entered' },
    },
    {
      id: 'api',
      layer: 'Spring Boot',
      action: { ko: '검증, 중복 방지, 트랜잭션 시작', en: 'Validate, deduplicate, open transaction' },
    },
    {
      id: 'tax',
      layer: 'Tax engine',
      action: { ko: '공급가액과 부가세 10% 분리', en: 'Split net amount and 10% VAT' },
    },
    {
      id: 'erp',
      layer: 'SAP ABAP Cloud',
      action: { ko: '회계 전표 생성', en: 'Create the accounting document' },
    },
  ],
  lines: [
    { side: 'debit', account: { ko: '지급수수료', en: 'Service expense' }, amount: 1_000_000 },
    { side: 'debit', account: { ko: '부가세대급금', en: 'Input VAT' }, amount: 100_000 },
    { side: 'credit', account: { ko: '미지급금', en: 'Accounts payable' }, amount: 1_100_000 },
  ],
};

export const strengths: readonly Strength[] = [
  {
    id: 'domain',
    title: { ko: '도메인을 코드의 경계로', en: 'Domain rules as code boundaries' },
    description: {
      ko: '회계·세무·ERP 규칙을 먼저 모델링하고, 그 경계를 따라 모듈과 트랜잭션을 나눕니다.',
      en: 'I model accounting, tax and ERP rules first, then draw modules and transactions along them.',
    },
  },
  {
    id: 'integrity',
    title: { ko: '데이터 정합성 우선', en: 'Integrity before throughput' },
    description: {
      ko: '멱등성, 감사 추적, 재처리 경로를 설계 단계에서 확정합니다.',
      en: 'Idempotency, audit trails and replay paths are decided at design time.',
    },
  },
  {
    id: 'evolution',
    title: { ko: '멈추지 않는 전환', en: 'Change without stopping' },
    description: {
      ko: '레거시를 한 번에 바꾸지 않고, 병행 운영과 대사 검증으로 단계적으로 옮깁니다.',
      en: 'Legacy systems move in stages, with parallel runs and reconciliation checks.',
    },
  },
];

export const careerTimeline: readonly CareerEntry[] = [
  {
    id: 'architect',
    period: '2021 - 2026',
    title: { ko: '엔터프라이즈 아키텍트', en: 'Enterprise architect' },
    organization: { ko: '글로벌 제조 그룹 (예시)', en: 'Global manufacturing group (sample)' },
    architecture: ['SAP ABAP Cloud', 'Spring Boot', 'Event-driven', 'React'],
    description: {
      ko: 'ERP 코어를 깨끗하게 유지하는 side-by-side 확장 구조와 전사 연계 표준을 설계했습니다.',
      en: 'Designed side-by-side extensions that keep the ERP core clean, plus company-wide integration standards.',
    },
  },
  {
    id: 'lead',
    period: '2016 - 2021',
    title: { ko: '기술 리드', en: 'Technical lead' },
    organization: { ko: '회계 SaaS 기업 (예시)', en: 'Accounting SaaS company (sample)' },
    architecture: ['Java', 'Spring', 'Rule engine', 'TypeScript'],
    description: {
      ko: '세무 계산 엔진을 분리하고, 법령 개정을 버전이 있는 규칙으로 관리하는 체계를 만들었습니다.',
      en: 'Extracted the tax calculation engine and managed legal changes as versioned rules.',
    },
  },
  {
    id: 'backend',
    period: '2012 - 2016',
    title: { ko: '백엔드 개발자', en: 'Backend developer' },
    organization: { ko: '금융 SI 기업 (예시)', en: 'Financial systems integrator (sample)' },
    architecture: ['Java', 'Oracle', 'Batch'],
    description: {
      ko: '대용량 마감 배치와 원장 대사 시스템을 개발하고 운영했습니다.',
      en: 'Built and ran high-volume closing batches and ledger reconciliation.',
    },
  },
  {
    id: 'erp',
    period: `${CAREER_START_YEAR} - 2012`,
    title: { ko: 'ERP 개발자', en: 'ERP developer' },
    organization: { ko: 'ERP 컨설팅사 (예시)', en: 'ERP consultancy (sample)' },
    architecture: ['SAP ERP', 'ABAP'],
    description: {
      ko: '재무회계(FI) 모듈의 커스터마이징과 인터페이스 개발을 담당했습니다.',
      en: 'Customised the Financial Accounting (FI) module and built its interfaces.',
    },
  },
];

export const techLayers: readonly TechLayer[] = [
  {
    id: 'frontend',
    name: { ko: 'Frontend', en: 'Frontend' },
    description: { ko: '업무 화면과 상태 관리', en: 'Business screens and state' },
    skills: ['React', 'TypeScript', 'MobX', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    name: { ko: 'Backend', en: 'Backend' },
    description: { ko: '도메인 서비스와 데이터 처리', en: 'Domain services and data processing' },
    skills: ['Java', 'Spring Boot', 'Python', 'MyBatis', 'Oracle', 'MariaDB', 'REST API'],
  },
  {
    id: 'enterprise',
    name: { ko: 'Enterprise / Cloud', en: 'Enterprise / Cloud' },
    description: { ko: '기간계, 확장, 배포', en: 'Core systems, extensions, delivery' },
    skills: ['SAP ABAP Cloud', 'SAP ERP', 'RAP', 'CDS View', 'Docker', 'CI/CD'],
  },
];

export const projects: readonly Project[] = [
  {
    id: 'tax-engine',
    category: 'backend',
    period: '2019 - 2021',
    title: { ko: '버전 관리형 세무 계산 엔진', en: 'Versioned tax calculation engine' },
    summary: {
      ko: '법령 개정에도 과거 신고분을 그대로 재현하는 계산 엔진',
      en: 'An engine that reproduces past filings even after tax law changes',
    },
    role: { ko: '아키텍처 설계, 기술 리드', en: 'Architecture and technical lead' },
    stack: ['Java', 'Spring Boot', 'MariaDB'],
    problem: {
      ko: '세율과 공제 조건이 서비스 코드에 흩어져 있어, 개정 때마다 전체 회귀 테스트가 필요했고 과거 계산 결과를 재현할 수 없었습니다.',
      en: 'Rates and deduction conditions were scattered across services, so every amendment meant a full regression run and past results could not be reproduced.',
    },
    solution: {
      ko: ['계산 규칙을 적용 기간이 있는 버전 데이터로 분리', '입력, 적용 규칙, 결과를 함께 저장해 감사 추적 확보', '과거 신고 데이터로 구성한 회귀 검증 세트 자동 실행'],
      en: ['Moved calculation rules into versioned, effective-dated data', 'Stored inputs, applied rules and results together for auditing', 'Automated a regression suite built from past filings'],
    },
    impact: {
      ko: ['개정 반영 기간 3주에서 4일로 단축 (샘플 수치)', '과거 계산 결과 재현 가능'],
      en: ['Amendment lead time cut from 3 weeks to 4 days (sample figure)', 'Past results became reproducible'],
    },
  },
  {
    id: 'clean-core',
    category: 'enterprise',
    period: '2022 - 2024',
    title: { ko: 'SAP Clean Core 확장 전환', en: 'SAP clean core extension migration' },
    summary: {
      ko: '수정된 표준 코드를 released API 기반 확장으로 전환',
      en: 'Replaced modified standard code with extensions on released APIs',
    },
    role: { ko: '엔터프라이즈 아키텍트', en: 'Enterprise architect' },
    stack: ['SAP ABAP Cloud', 'RAP', 'CDS View'],
    problem: {
      ko: '오랫동안 누적된 표준 수정과 직접 테이블 접근 때문에 ERP 업그레이드가 번번이 지연됐습니다.',
      en: 'Years of standard modifications and direct table access repeatedly delayed ERP upgrades.',
    },
    solution: {
      ko: ['커스텀 객체를 사용 빈도와 업그레이드 위험도로 분류', 'RAP과 released CDS View 기반으로 확장 재작성', '신규 개발에 적용할 아키텍처 점검 기준 수립'],
      en: ['Classified custom objects by usage and upgrade risk', 'Rewrote extensions on RAP and released CDS views', 'Set architecture checks for all new development'],
    },
    impact: {
      ko: ['업그레이드 영향 분석 기간 60% 감소 (샘플 수치)', '미사용 커스텀 객체 정리'],
      en: ['Upgrade impact analysis time down 60% (sample figure)', 'Retired unused custom objects'],
    },
  },
  {
    id: 'closing-batch',
    category: 'backend',
    period: '2014 - 2016',
    title: { ko: '월 마감 배치 병렬화', en: 'Parallel month-end closing batch' },
    summary: {
      ko: '재시작 가능한 구간 단위 처리로 마감 시간 단축',
      en: 'Shorter closing through restartable, partitioned processing',
    },
    role: { ko: '백엔드 개발', en: 'Backend developer' },
    stack: ['Java', 'Oracle', 'Batch'],
    problem: {
      ko: '단일 스레드 마감 배치가 업무 시작 전에 끝나지 않았고, 실패하면 처음부터 다시 실행해야 했습니다.',
      en: 'The single-threaded closing batch overran into business hours and had to restart from zero on failure.',
    },
    solution: {
      ko: ['병목 SQL을 실행 계획으로 확인하고 인덱스와 처리 방식 개선', '법인과 계정 범위로 partition을 나눠 병렬 실행', 'checkpoint 기록과 실패 구간 재처리 구현'],
      en: ['Profiled execution plans and fixed the slow SQL', 'Partitioned by company and account range to run in parallel', 'Added checkpoints and replay of failed partitions only'],
    },
    impact: {
      ko: ['마감 시간 7시간에서 1.5시간으로 단축 (샘플 수치)', '장애 시 실패 구간만 재처리'],
      en: ['Closing time cut from 7 h to 1.5 h (sample figure)', 'Only failed partitions are replayed'],
    },
  },
  {
    id: 'journal-workbench',
    category: 'frontend',
    period: '2020 - 2021',
    title: { ko: '대량 전표 입력 워크벤치', en: 'Bulk journal entry workbench' },
    summary: {
      ko: '수천 행 전표를 키보드 중심으로 입력하고 즉시 검증하는 화면',
      en: 'Keyboard-first entry and instant validation for thousands of journal lines',
    },
    role: { ko: '프론트엔드 설계 및 개발', en: 'Frontend design and development' },
    stack: ['React', 'TypeScript', 'MobX'],
    problem: {
      ko: '행이 많아지면 화면이 느려지고, 차대 불일치를 저장 시점에야 알 수 있었습니다.',
      en: 'The screen slowed down with many rows, and imbalances surfaced only on save.',
    },
    solution: {
      ko: ['행 virtualization으로 렌더링 범위 제한', 'MobX computed 값으로 차대 합계를 실시간 계산', '스프레드시트 방식의 붙여넣기와 단축키 지원'],
      en: ['Virtualised rows to limit rendering', 'Computed debit and credit totals live with MobX', 'Added spreadsheet-style paste and shortcuts'],
    },
    impact: {
      ko: ['전표 입력 시간 40% 감소 (샘플 수치)', '저장 전 불일치 확인'],
      en: ['Entry time down 40% (sample figure)', 'Imbalances caught before saving'],
    },
  },
  {
    id: 'integration-hub',
    category: 'enterprise',
    period: '2024 - 2026',
    title: { ko: 'ERP 연계 이벤트 허브', en: 'ERP integration event hub' },
    summary: {
      ko: '점대점 인터페이스를 추적 가능한 이벤트 흐름으로 통합',
      en: 'Consolidated point-to-point interfaces into traceable event flows',
    },
    role: { ko: '아키텍처 설계', en: 'Architecture design' },
    stack: ['Spring Boot', 'Python', 'SAP ERP', 'Docker'],
    problem: {
      ko: '시스템마다 별도 인터페이스를 두어 누락과 중복 전송의 원인을 찾기 어려웠습니다.',
      en: 'Separate interfaces per system made lost and duplicated messages hard to trace.',
    },
    solution: {
      ko: ['outbox 패턴으로 업무 트랜잭션과 이벤트 발행 정합성 확보', '멱등 key로 중복 수신 차단', '대사 리포트와 재처리 화면 제공'],
      en: ['Used the outbox pattern to keep transactions and events consistent', 'Blocked duplicates with idempotency keys', 'Provided reconciliation reports and a replay console'],
    },
    impact: {
      ko: ['장애 원인 파악 시간 단축 (샘플)', '신규 연계 추가 절차 표준화'],
      en: ['Faster root cause analysis (sample)', 'A standard path for adding integrations'],
    },
  },
];

export const uiText: Localized<UiText> = {
  ko: {
    nav: { about: '경력', stack: '기술', projects: '프로젝트', contact: '연락' },
    actions: {
      viewProjects: '프로젝트 보기',
      contactMe: '연락하기',
      toDarkTheme: '다크 모드로 전환',
      toLightTheme: '라이트 모드로 전환',
      switchLanguage: 'Switch to English',
      openMenu: '메뉴 열기',
      closeMenu: '메뉴 닫기',
      close: '닫기',
      copyEmail: '이메일 복사',
      viewDetail: '상세 보기',
      sendMessage: '메시지 보내기',
      sending: '보내는 중',
    },
    hero: {
      experienceBadge: `경력 ${YEARS_OF_EXPERIENCE}년`,
      debit: '차변',
      credit: '대변',
      total: '합계',
      balanced: '차변과 대변 일치',
      currency: '단위: 원',
    },
    about: { title: '일하는 기준', timelineTitle: '경력과 아키텍처' },
    stack: { title: '계층별 기술 스택' },
    projects: {
      title: '문제를 어떻게 풀었는가',
      filterLabel: '프로젝트 분류',
      empty: '이 분류의 프로젝트가 아직 없습니다. 다른 분류를 선택하세요.',
      filters: { all: '전체', enterprise: 'Enterprise', backend: 'Backend', frontend: 'Frontend' },
      problem: '문제',
      solution: '해결',
      impact: '성과',
      role: '역할',
      period: '기간',
      stack: '기술',
    },
    contact: {
      title: '함께 풀 문제가 있다면',
      description: '채용, 아키텍처 자문, 협업 제안을 받습니다.',
      github: 'GitHub 프로필',
      name: '이름',
      email: '회신 이메일',
      message: '메시지',
      demoNotice: '데모 폼이라 입력한 내용은 전송되거나 저장되지 않습니다.',
      required: '필수 입력 항목입니다.',
      invalidEmail: '이메일 형식을 확인하세요.',
    },
    toast: {
      emailCopied: '이메일 주소를 복사했습니다.',
      copyFailed: '복사하지 못했습니다. 주소를 직접 선택해 복사하세요.',
      messageSimulated: '전송 과정을 시연했습니다. 실제로 발송되지는 않았습니다.',
    },
    footer: { rights: '모든 권리 보유.' },
  },
  en: {
    nav: { about: 'Career', stack: 'Stack', projects: 'Projects', contact: 'Contact' },
    actions: {
      viewProjects: 'View projects',
      contactMe: 'Get in touch',
      toDarkTheme: 'Switch to dark mode',
      toLightTheme: 'Switch to light mode',
      switchLanguage: '한국어로 전환',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      close: 'Close',
      copyEmail: 'Copy email',
      viewDetail: 'View details',
      sendMessage: 'Send message',
      sending: 'Sending',
    },
    hero: {
      experienceBadge: `${YEARS_OF_EXPERIENCE} years of experience`,
      debit: 'Debit',
      credit: 'Credit',
      total: 'Total',
      balanced: 'Debits equal credits',
      currency: 'Amounts in KRW',
    },
    about: { title: 'How I work', timelineTitle: 'Career and architecture' },
    stack: { title: 'Stack by layer' },
    projects: {
      title: 'Problems and how they were solved',
      filterLabel: 'Project category',
      empty: 'No projects in this category yet. Pick another category.',
      filters: { all: 'All', enterprise: 'Enterprise', backend: 'Backend', frontend: 'Frontend' },
      problem: 'Problem',
      solution: 'Solution',
      impact: 'Impact',
      role: 'Role',
      period: 'Period',
      stack: 'Stack',
    },
    contact: {
      title: 'Have a problem to solve together?',
      description: 'Open to roles, architecture advisory and collaboration.',
      github: 'GitHub profile',
      name: 'Name',
      email: 'Reply-to email',
      message: 'Message',
      demoNotice: 'This is a demo form. Nothing you type is sent or stored.',
      required: 'This field is required.',
      invalidEmail: 'Check the email format.',
    },
    toast: {
      emailCopied: 'Email address copied.',
      copyFailed: 'Could not copy. Select the address and copy it manually.',
      messageSimulated: 'Sending was simulated. Nothing was actually delivered.',
    },
    footer: { rights: 'All rights reserved.' },
  },
};

export const numberLocale: Record<Language, string> = { ko: 'ko-KR', en: 'en-US' };
