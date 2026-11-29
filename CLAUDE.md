# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

18년 차 풀스택 엔지니어/엔터프라이즈 아키텍트의 프로필 SPA다(`README.md`: "나만의 프로필 웹사이트"). 요구사항 원문은 `PRD.md`에 있다.

## 명령어

```powershell
npm ci              # 의존성 설치
npm run dev         # 개발 서버 (base: /)
npm run typecheck   # tsc --noEmit
npm run build       # typecheck 후 dist/ 생성
npm run preview     # build 결과 확인 (base: /my-profile-site/)
```

lint 도구와 테스트 러너는 설정되어 있지 않다. 변경 검증은 `npm run build`와 브라우저 확인으로 한다.

## 배포

- `main`에 push하면 `.github/workflows/deploy.yml`이 build해서 GitHub Pages(https://yongweonchoi.github.io/my-profile-site/)에 **바로 공개**한다. 저장소도 public이다.
- `vite.config.ts`의 `base`는 저장소 이름에 맞춘 값이다. `public/`의 파일을 코드에서 참조할 때는 `/`로 시작하는 경로를 직접 쓰지 말고 `import.meta.env.BASE_URL`을 붙인다.

## 제약 (PRD)

- TypeScript strict, `any` 금지.
- 상태 관리는 MobX 클래스 스토어(`makeAutoObservable`)를 쓰고, 스토어를 읽는 컴포넌트는 모두 `observer`로 감싼다.
- Tailwind CSS v4(`tailwind.config` 파일 없이 `src/index.css`에서 설정), `class` 기반 다크 모드, 아이콘은 `lucide-react`.

## 구조

데이터 흐름은 `types/portfolio.ts` → `data/mockPortfolioData.ts` → `stores/PortfolioStore.ts` → 컴포넌트다.

- **콘텐츠와 UI 문구**는 모두 `data/mockPortfolioData.ts`에 있다. 다국어 값은 `Localized<T>`(`ko`, `en` 모두 필수)이고, 컴포넌트는 `value[language]` 또는 `portfolioStore.text.*`로 읽는다. 문구를 추가할 때는 `UiText` 타입을 먼저 고친다.
- **데이터**의 이름, 경력, 프로젝트, 성과 수치는 임의의 샘플이다. 실제 이력은 사용자가 제공한 내용만 반영한다.
- **스토어**는 singleton `portfolioStore` 하나를 직접 import한다(Context 없음). 언어, 테마, 프로젝트 필터, 선택된 프로젝트, toast를 관리한다. 폼 입력값과 모바일 메뉴처럼 한 컴포넌트에서만 쓰는 상태는 `useState`를 쓴다.
- **DOM 동기화**(`html`의 `dark` class와 `lang`)는 `App.tsx`가 담당한다. toast 영역도 `App.tsx`에 있고, 메시지는 문자열이 아니라 `UiText['toast']`의 key로 전달한다.
- **테마**는 `index.html`의 inline script가 첫 paint 전에 먼저 적용한다. `localStorage` key(`portfolio.theme`)를 바꾸면 이 script와 스토어를 함께 고친다.
- **색상**은 `index.css`의 CSS 변수(`:root`, `.dark`)를 `@theme inline`으로 연결한 token(`bg-surface`, `text-muted`, `text-accent` 등)을 쓴다. 컴포넌트마다 `dark:` variant를 붙이지 않는다.
- **프로젝트 모달**은 native `<dialog>`다. 스토어의 `selectedProjectId`로 `showModal()`/`close()`를 동기화하고, Esc나 backdrop으로 닫히면 `onClose`가 스토어를 갱신한다.
- **문의 폼**은 Mock이라 네트워크 요청이 없다. 화면에도 전송되지 않는다고 안내한다.

`lucide-react` 1.x에는 brand icon(`Github` 등)이 없어 GitHub 링크에 `GitBranch`를 쓴다.
