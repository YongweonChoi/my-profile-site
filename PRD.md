# PRD: Enterprise Full-Stack Engineer & Architect Profile Website

## 1. Project Overview & Goal
- **Objective**: 18년 차 시니어 풀스택 엔지니어이자 엔터프라이즈 아키텍트(Java/Spring Boot, Python, React/TypeScript, SAP ABAP Cloud/ERP)의 경력과 기술적 정체성을 보여주는 개인 프로필 및 포트폴리오 SPA(Single Page Application) 구축.
- **Target Audience**: 시니어/아키텍트 채용 담당자, 테크 리드(CTO/VP), 비즈니스 협업 파트너.
- **Core Value**: 단순 이력 나열이 아닌, 엔터프라이즈 도메인(ERP, 회계/세무 엔진)과 모던 웹 아키텍처를 아우르는 **문제 해결 능력(Problem -> Solution -> Impact)**과 아키텍처 역량 시각화.

---

## 2. Tech Stack & Strict Constraints
Claude Code는 아래 기술 스택 및 버전을 엄격히 준수하여 구현해야 한다.

- **Framework**: React 19+ with Vite
- **Language**: TypeScript (Strict Mode 활성화, `any` 타입 사용 금지)
- **State Management**: **MobX** (`mobx`, `mobx-react-lite`)
  - 클래스 기반 스토어(`makeAutoObservable`) 사용
  - 모든 반응형 컴포넌트는 `observer`로 래핑
- **Styling**: Tailwind CSS v4 (또는 v3 설정 완비, `class` 기반 다크 모드 지원)
- **Icons**: `lucide-react`
- **Build & Package Manager**: `npm` (또는 `pnpm`)

---

## 3. Directory Architecture
```text
/
├── public/
├── src/
│   ├── types/
│   │   └── portfolio.ts          # 도메인 엔티티 및 다국어(KO/EN) 인터페이스 정의
│   ├── data/
│   │   └── mockPortfolioData.ts  # 18년 차 경력 기반 Mock 데이터 (한/영 동시 지원)
│   ├── stores/
│   │   └── PortfolioStore.ts     # MobX 전역 스토어 (언어, 테마, 필터, 모달, 토스트 상태)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # 상단 고정 네비게이션 (언어 KO/EN 토글, 다크/라이트 토글)
│   │   │   └── Footer.tsx        # 하단 카피라이트 및 소셜 링크
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # 핵심 아이덴티티, 18년 경력 배지, CTA 버튼
│   │   │   ├── AboutTimeline.tsx # 핵심 역량 요약 및 주요 경력 아키텍처 타임라인
│   │   │   ├── TechStack.tsx     # 영역별 기술 스택(Backend, Frontend, Enterprise/Cloud)
│   │   │   ├── ProjectSection.tsx# 카테고리 필터링 및 프로젝트 카드 그리드
│   │   │   └── Contact.tsx       # 이메일 원클릭 복사, GitHub 링크, 메시지 전송 폼(Mock)
│   │   └── modals/
│   │       └── ProjectModal.tsx  # 프로젝트 상세 모달 (Problem-Solution-Impact 구조)
│   ├── App.tsx                   # 최상위 레이아웃 및 다크모드 class 동기화
│   ├── main.tsx                  # 엔트리 포인트
│   └── index.css                 # Tailwind directives 및 커스텀 스크롤바/폰트 스타일
├── index.html
├── package.json
├── tsconfig.json
└── PRD.md
```
