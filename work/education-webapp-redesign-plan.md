# 말높임 상황 조정실 — 교육용 웹앱 전체 리디자인 계획

> **작성일:** 2026-08-30 (Asia/Seoul)
> **대상:** `/Volumes/ External Drive 256G/Dev2/codex/honorific-context-switchboard`
> **요청 모드:** `full` 리디자인
> **현재 상태:** 리디자인 구현·검증·GitHub Pages 배포 완료

## 1. 현재 실행 상태와 안전 게이트

이 문서는 기존 앱의 기능을 유지하면서 시각 계층과 학습자 경험을 전면 재설계하기 위한 실행 계획입니다. 계획 수립 시점에는 커밋·푸시·릴리스·배포·HVC 등록을 범위 밖으로 두었지만, 구현 완료 후 사용자가 커밋·푸시·배포를 명시적으로 요청하여 별도 릴리스 게이트를 수행했습니다. HVC 등록과 외부 서비스 연결은 여전히 범위 밖입니다.

### 필수 Skill 점검

| 역할 | 런타임 상태 | 실제 `SKILL.md` | 읽은 시점 | 비고 |
|---|---|---|---|---|
| 상위 오케스트레이션 | available | `/Users/kimhongnyeon/.codex/skills/education-webapp-redesign/SKILL.md` | 2026-08-30 | 전체 실행 계약 확인 |
| `$impeccable` | available | `/Users/kimhongnyeon/.codex/skills/impeccable/SKILL.md` | 2026-08-30 | `context.mjs` 1회 실행, `new-work.md`·`critique.md`·`audit.md` 확인 |
| `$ui-ux-pro-max` | available via explicit user invocation | `/Users/kimhongnyeon/.agents/skills/ui-ux-pro-max/SKILL.md` | 2026-08-30 | 사용자가 직접 제공한 경로를 읽고 739줄 전체와 검색 스크립트·Python 3.14.7을 확인함 |
| `$redesign-existing-projects` | available | `/Users/kimhongnyeon/.codex/skills/redesign-existing-projects/SKILL.md` | 2026-08-30 | 기존 스택 보존·점진적 수정 규칙 확인 |
| `$imagegen` | available | `/Users/kimhongnyeon/.codex/skills/imagegen/SKILL.md` | 2026-08-30 | 생성·검토·버전 자산 규칙 확인 |

Stage 0은 다음 명령으로 수행했으며 exit `0`입니다.

```text
python3 /Users/kimhongnyeon/.codex/skills/education-webapp-redesign/scripts/stage0_bootstrap.py \
  --manifest /Users/kimhongnyeon/.codex/skills/education-webapp-redesign/references/stage-0-resources.json \
  --mode check --scope user --offline \
  --project-root '/Volumes/ External Drive 256G/Dev2/codex/honorific-context-switchboard' \
  --report '/Volumes/ External Drive 256G/Dev2/codex/honorific-context-switchboard/work/education-webapp-redesign-stage0-report.md'
```

Stage 0 보고서는 [education-webapp-redesign-stage0-report.md](./education-webapp-redesign-stage0-report.md)에 있습니다. 당시 활성 목록에는 `$ui-ux-pro-max`가 보이지 않아 구현을 보류했지만, 사용자가 `/Users/kimhongnyeon/.agents/skills/ui-ux-pro-max/SKILL.md`를 직접 호출해 주셨습니다. 해당 문서를 전체 확인하고 `scripts/search.py`를 사용할 수 있음을 검증했으므로, 이 계획의 초기 감사부터 작업을 재개합니다.

`$impeccable context.mjs --target src/app/App.tsx` 결과에서는 `PRODUCT.md`와 `DESIGN.md`가 없고 기존 시각 구현은 존재한다고 확인되었습니다. 새 시각 세계를 확정하기 전 기존 README·구현 계획을 제품 진실의 입력으로 정리하고, 필요한 경우 Impeccable의 `init` 흐름에서 한 번 확인받습니다.

## 2. 먼저 확인한 프로젝트 규칙과 기존 문서

우선순위 순서대로 확인한 결과입니다.

| 우선순위 | 경로 | 결과 |
|---|---|---|
| 1 | 저장소 내 `AGENTS.md` | 파일 없음. 사용자 메시지로 제공된 AGENTS 규칙(한국어 존댓말, 계획 선행, 500줄 제한, `gi-pulse`, 업데이트 내역, VoiceOver 제외 등)을 적용 |
| 2 | `EDUCATION_DESIGN.md` | 파일 없음 |
| 3 | `design-system/MASTER.md` | 파일 없음. `$ui-ux-pro-max` 검색 결과 검증 후 이번 리디자인의 기준 시스템으로 생성 |
| 기존 제품 문서 | `README.md` | 초등 3~6학년, 무음·정적·현재 탭 메모리, 점수·순위 없음, 라이트 모드 고정 확인 |
| 기존 기능 계획 | `2026-08-28-honorific-context-switchboard-implementation-plan.md` | 학습 계약, 6개 고정 미션, 상태 전이, 타입·판정 경계, 개인정보·오디오 제외 확인 |
| 콘텐츠 규칙 | `docs/content-review.md` | 6개 미션이 `approved`; 검수 문장과 지역·가정·세대 차이 주의사항 보존 |
| 자산 규칙 | `docs/image-rights-ledger.md` | 현재 7개 장식용 자체 제작 SVG, 텍스트·외부 참조 없음, 원본 보존 원칙 확인 |
| QA 규칙 | `docs/qa/acceptance-checklist.md`, `docs/qa/release-evidence.md` | 자동 검증과 사람 검수를 분리하고 VoiceOver를 범위에서 제외하는 기존 계약 확인 |

## 3. 현재 앱의 기준선

### 기술·진입 경로

- Vite + React 19 + TypeScript 정적 SPA이며 Next.js로 마이그레이션하지 않습니다.
- 패키지 매니저는 npm(`package-lock.json`)입니다.
- 진입점은 `src/main.tsx`, 앱 셸은 `src/app/App.tsx`, 프로덕션 base는 `/honorific-context-switchboard/`입니다.
- UI는 vanilla CSS(`src/styles/tokens.css`, `src/styles/app.css`, `src/styles/motion.css`)로 구성됩니다.
- 외부 API, 로그인, 분석 SDK, 광고, 쿠키, Web Storage, IndexedDB, 학생용 오디오·TTS·녹음은 현재도 사용하지 않으며 리디자인 후에도 금지합니다.

### 학습자 흐름

```text
입구
  → 상황판: 누구에게 / 어디에서
  → 말하기 목적
  → 표현 비교
  → 적합성 판단
  → 수정판
  → 다른 표현 확인
  → 기록 남기기
  → 6개 미션 완료 후 나의 대화 기록
```

`src/app/sessionReducer.ts`의 전이 잠금, `src/domain/honorificEvaluator.ts`의 단일 판정 경계, `src/content/missions.ts`의 검수된 문장은 리디자인에서 보존합니다. 화면 컴포넌트가 정답 배열을 직접 조회하지 않는 현재 구조도 유지합니다.

### 확인된 기존 강점

- 6개 고정 미션과 복수 정답을 콘텐츠 무결성 검사로 고정했습니다.
- 최초 판단·근거·수정 결과를 기록하며 점수·등급·순위를 사용하지 않습니다.
- `aria-pressed`, fieldset/legend, 결과 상태, 모달 포커스 복귀, `prefers-reduced-motion`, 현재 탭 메모리 경계를 이미 구현했습니다.
- 단계별 필수 CTA인 `상황에 대어 보기`와 `수정 표현 확인`에만 `gi-pulse`가 적용되어 있습니다.
- 현재 `npm run lint`, `npm run typecheck`, `npm run test:run`, `npm run test:a11y`, `npm run check:lines`가 모두 exit `0`입니다. 자동 접근성 테스트에는 jsdom canvas API 미구현으로 인한 기존 stderr 경고가 있으나 serious/critical 위반은 0건입니다.

### 초기 감사에서 검증할 가설

아래는 아직 `$impeccable` 초기 감사 결과가 아니라, 소스와 현재 구조에서 확인한 감사 가설입니다. 런타임 게이트가 해소되면 실제 초기 감사에서 영향도·근거·P0~P3를 확정합니다.

1. `src/styles/app.css`가 484줄의 단일 파일에 전역·입구·단계·보고서·모달 스타일을 모두 담고 있어, 전체 리디자인 시 토큰과 컴포넌트 규칙이 다시 섞일 위험이 있습니다.
2. 입구(`EntranceScreen.tsx`)는 히어로 장식, 긴 미션 목록, 저장 안내 뒤에 시작 CTA가 있어 좁은 화면에서 첫 행동까지의 거리가 길어질 수 있습니다.
3. 진행 표시(`ProgressSteps.tsx`)는 숫자와 `title` 중심이라 현재 미션의 의미와 전체 단계가 시각적으로 충분히 드러나는지 모바일에서 확인해야 합니다.
4. 흰색 카드·테두리·그림자와 둥근 버튼이 여러 화면에 반복되어, 교육 콘텐츠의 핵심인 “상황을 읽고 말투를 고르는 과정”보다 컴포넌트 틀이 먼저 보일 수 있습니다.
5. 선택·피드백·결과 상태의 시각 위계와 다음 행동의 위치를 일관되게 재배치할 필요가 있습니다. 색만으로 상태를 전달하지 않고 텍스트·아이콘·테두리·`aria-pressed`를 함께 유지해야 합니다.
6. 현재 장면 SVG는 모두 장식용으로 적절히 `alt=""` 처리되어 있으므로, 품질이 낮다고 가정해 자동 교체하지 않습니다. 렌더 크기·비율·맥락을 실제 감사한 뒤 일반 장식에 한해 교체 여부를 판단합니다.
7. 키보드 사용자를 위한 전역 skip link, 상태 변화 뒤 포커스 위치, 200% 글자 확대 및 320px 세로 흐름을 실제 브라우저에서 다시 확인합니다. VoiceOver 검증은 기존 프로젝트 계약대로 하지 않습니다.

## 4. 리디자인 목표와 보존 범위

### 목표

- 첫 화면에서 “사람의 높고 낮음이 아니라 상황에 어울리는 표현을 고르는 활동”과 첫 행동을 한 번에 이해하게 합니다.
- 매 단계에서 현재 질문, 선택 가능한 정보, 왜 그런지, 다음 행동을 한 화면 위계로 보여 줍니다.
- 초등 3~6학년이 읽을 수 있는 짧고 구체적인 문장과 충분한 터치 영역을 유지합니다.
- 6개 미션의 상태·콘텐츠·판정은 그대로 두고, 학습 흐름을 더 안정적으로 완주할 수 있게 시각·상호작용을 개선합니다.
- 밝은 교실용 라이트 모드와 오프라인 친화성을 유지합니다.

### 변경하지 않을 범위

- `src/domain/*`, `src/content/missions.ts`, `src/content/evidenceCatalog.ts`의 교육 판정·검수 문장을 근거 없이 바꾸지 않습니다.
- `src/app/sessionReducer.ts`의 상태 전이·최초 응답 기록·재시작 동작을 변경하지 않습니다. UX상 꼭 필요한 변경이 발견되면 테스트와 근거를 먼저 제시합니다.
- 점수·순위·타이머·학생 이름·계정·서버 저장·자유 입력 AI 채점·외부 요청·학생용 음성 기능·다크 모드를 추가하지 않습니다.
- 사실성·출처가 중요한 역사 사진, 지도, 도식, 로고, 실존 인물·장소 자산은 생성하거나 자동 교체하지 않습니다.
- HVC 등록과 외부 서비스 연결은 하지 않습니다.

## 5. 확정된 화면 구조와 상태 표현

`$ui-ux-pro-max`의 `--design-system` 결과와 `ux`·`typography`·`react`·`style`·`product` 검색 결과를 초기 감사와 대조해 [design-system/MASTER.md](../design-system/MASTER.md)에 기록했습니다. 검색된 Hero + Testimonials 패턴은 검증된 증언·프로필이 없는 자기주도 학습 앱과 맞지 않아 적용하지 않고, 학습 흐름 중심 구조로 조정합니다.

| 화면 | 핵심 위계 | 리디자인 방향 |
|---|---|---|
| 입구 | 학습 목적 → 첫 행동 → 활동 범위 → 저장 안내 | 짧은 한 문장 설명과 `활동 시작하기`를 첫 뷰 안에 두고, 6개 미션은 접거나 펼치지 않고 읽기 쉬운 목록으로 보조 배치 |
| 상황판 | 상대·장소를 읽는 근거 | 장면 장식은 보조로 낮추고, 관계·장소 선택 영역을 두 개의 명확한 질문 블록으로 구성 |
| 말하기 목적 | 하나의 목적 선택 | 목적 선택지의 짧은 제목과 설명을 분리해 읽기 부담을 낮춤 |
| 표현 비교 | 두 문장의 공통 뜻과 차이 | 두 표현을 동일한 기준선에 놓고, 질문과 선택 결과를 한 묶음으로 연결 |
| 적합성 판단 | 문장별 3가지 판단 | 문장마다 판단 범위를 명시하고 오답 피드백을 해당 문장 바로 아래에 배치 |
| 수정판 | 바꿀 블록 선택 → 결과 문장 | 원문과 결과를 전후 관계로 보여 주며 `수정 표현 확인`만 단계의 primary CTA로 유지 |
| 다른 표현 | 복수의 자연스러운 해법 | “둘 다 가능함”을 색이 아닌 문구·표시로 설명하고 `기록 남기기`로 닫음 |
| 결과 기록 | 최초 판단·근거·수정 결과·다음 행동 | 긴 6개 기록을 스캔 가능한 섹션으로 구성하고 인쇄·처음부터 다시 하기를 보조 행동으로 구분 |

데스크톱에서는 상황 요약과 단계 진행을 좌우로 정렬하되 고정 사이드바로 학습 영역을 밀어내지 않습니다. 320~480px에서는 모든 콘텐츠를 세로로 흐르게 하고 CTA가 긴 설명 아래 묻히지 않게 합니다.

## 6. 후보 파일과 책임

실제 변경 목록은 초기 감사와 디자인 시스템 확정 뒤 좁힙니다. 다음은 현재 구조에 맞춘 후보입니다.

### 디자인 토큰·레이아웃

- `src/styles/tokens.css`: 색상·서체·간격·반경·표면·그림자·포커스·z-index·모션 토큰으로 재정리. 라이트 모드만 정의.
- `src/styles/app.css`: 전역 reset·공통 접근성·앱 셸만 남기고, 500줄에 가까운 현재 파일을 기능별 스타일 파일로 분리.
- 후보 추가 파일: `src/styles/layout.css`, `src/styles/components.css`, `src/styles/steps.css`, `src/styles/report.css`. 각 파일은 500줄 미만을 유지하며 `src/main.tsx`에서 명시적으로 import합니다.
- `src/styles/motion.css`: `gi-pulse`는 필수 단계 CTA에만 유지하고, `prefers-reduced-motion`과 앱의 움직임 줄이기 스위치에서는 애니메이션 대신 정적 외곽선·배지로 낮춥니다.

### 앱 셸·공통 컴포넌트

- `src/app/App.tsx`: skip link, 의미 있는 landmark, 단계별 heading·포커스 이동, 헤더 도구의 우선순위만 조정합니다.
- `src/components/ActionButton.tsx`: primary/secondary/tertiary 규칙, hover·pressed·disabled·focus-visible 상태를 토큰으로 통일합니다.
- `src/components/ProgressSteps.tsx`: 현재 미션·단계·완료 상태를 숫자만이 아닌 텍스트와 의미 있는 상태로 전달합니다.
- 후보 추가 파일: `src/components/SkipLink.tsx`, `src/components/ContextSummary.tsx`, `src/components/StepFrame.tsx`. 중복 JSX가 실제로 발생할 때만 추가합니다.
- `src/components/ModalDialog.tsx`, `UpdateHistoryButton.tsx`, `UpdateHistoryDialog.tsx`: 기존 포커스 트랩·복귀와 업데이트 내역 버튼을 보존하면서 새 스타일만 적용합니다.

### 학습 화면·결과

- `src/features/honorific-switchboard/EntranceScreen.tsx`와 `ExpressionWorkbench.tsx`: 첫 행동과 단계 프레임을 재배치하되 props·상태 계약은 유지합니다.
- `src/features/honorific-switchboard/steps/*.tsx`: 질문·선택·피드백·CTA의 시각적 묶음만 개선하고, 선택 action과 검수 문장은 보존합니다.
- `src/features/honorific-switchboard/FeedbackPanel.tsx`: `role="status"`의 사용 범위와 중복 안내를 점검하여 상태를 짧고 구체적으로 표시합니다.
- `src/features/report/LearningReport.tsx`, `src/features/report/print.css`: 결과 기록을 읽기 쉬운 구조로 재정렬하고 인쇄 레이아웃을 유지합니다.
- `src/content/labels.ts`, `src/update/updateHistory.ts`: 문구가 실제 화면 계층에 맞는지 검토하고, 구현이 끝날 때마다 최신 개선 항목을 앞에 추가합니다.

### 테스트·문서

- 기존 컴포넌트·reducer·도메인·a11y·privacy·release 테스트는 유지하고 변경된 접근성 이름·레이아웃 계약만 함께 갱신합니다.
- `src/features/**/` 테스트와 `e2e/learner-flow.spec.ts`, `e2e/keyboard.spec.ts`, `e2e/mobile-reduced-motion.spec.ts`에 실제 시작→결과→다음 행동을 추가 확인합니다.
- `tests/assets/visual-system.test.ts`와 `docs/image-rights-ledger.md`는 새 자산이 생길 때만 1:1로 갱신합니다.
- 구현 완료 후 `work/education-webapp-redesign-audit.md`, `work/education-webapp-redesign-assets.md`, `work/education-webapp-redesign-report.md`를 실제 결과로 채웁니다.

## 7. 이미지 자산 정책

현재 자산 사용처는 `src/features/honorific-switchboard/EntranceScreen.tsx`의 입구 히어로 SVG, `src/features/honorific-switchboard/steps/ContextStep.tsx`의 장면 SVG, `src/assets/scenes.ts`의 설정별 매핑, `public/favicon.svg`입니다. CSS `url()`, `srcset`, preload, 외부 이미지 핫링크는 현재 확인되지 않았습니다.

- 이미지 생성 단계에 들어가기 직전에 상위 Skill 부모의 `references/asset-safety.md`를 반드시 읽습니다.
- 현재 SVG는 관계·장소·목적을 증명하는 자산이 아니라 장식용 자체 제작 벡터이므로, 먼저 유지 가능성을 검토합니다.
- 교체가 필요하다고 확인된 일반 장식·개념 일러스트만 `$imagegen`으로 생성합니다. 프롬프트에는 초등 3~6학년, 해당 화면의 학습 역할, 구도·비율·톤을 명시하고 이미지 안 문자·숫자·로고·근거 없는 사실을 금지합니다.
- 원본은 덮어쓰지 않고 `inclusive-conversation-switchboard-v2.webp`, `context-classroom-v2.webp`처럼 버전 파일로 저장합니다. 생성 결과는 직접 확인하고 부적합하면 폐기합니다.
- 모든 import·경로·테스트 fixture·권리 장부를 함께 갱신하고, `work/education-webapp-redesign-assets.md`에 원본·새 경로·역할·alt 결정·검토 상태를 기록합니다.
- 판단이 애매하거나 사실성을 전달하는 자산이면 `human review required`로 남기고 자동 교체하지 않습니다.

## 8. 구현·검증 순서

사용자 직접 호출로 런타임 게이트가 해소된 뒤 다음 순서로 진행합니다.

1. **제품 진실과 초기 감사** — 기존 README·계획·콘텐츠 문서를 바탕으로 `$impeccable` 초기 감사 결과를 `work/education-webapp-redesign-audit.md`에 저장했습니다. 감사는 시작→활동→피드백→결과→다음 행동 전체를 다뤘습니다.
2. **디자인 시스템** — `$ui-ux-pro-max`를 직접 호출 경로에서 전체 로드한 뒤 `--design-system`과 `ux`·`typography`·`react`·`style`·`product` 검색을 실행했습니다. 부적합한 testimonials 패턴은 제외하고 `design-system/MASTER.md`에 검증된 결과를 기록했습니다.
3. **TDD 리디자인 구현** — 건너뛰기 링크와 진행 의미를 테스트로 보강한 뒤 `$redesign-existing-projects` 규칙에 따라 기존 컴포넌트·상태·콘텐츠를 보존한 변경을 적용했습니다. 모든 TS·TSX·CSS 파일은 500줄 미만입니다.
4. **자산 감사·교체** — `asset-safety.md`를 읽고 기존 SVG 7개를 유지했습니다. `OPENAI_API_KEY` 부재로 `$imagegen` 생성·교체는 실행하지 않았으며 그 사유를 `work/education-webapp-redesign-assets.md`에 적었습니다.
5. **최종 검수** — `$impeccable` 변경 UI 대상 탐지 결과 `[]`를 확인하고, 모바일 계층·키보드·포커스·reduced motion·라이트 모드·가로 넘침을 브라우저와 자동화로 확인했습니다. 결과는 `work/education-webapp-redesign-final-audit.md`에 기록했습니다.
6. **자동 검증** — 실제 `package.json` 스크립트를 실행했습니다.

```text
npm run lint
npm run typecheck
npm run test:run
npm run test:a11y
npm run check:lines
npm run build
npm run test:release
npm run test:e2e
```

브라우저 검증은 Playwright preview의 Pages base path를 사용하고, 가능하면 `page.goto("./")`로 진입합니다. 320px, 375px, 768px, 1280px에서 시작부터 결과·다음 행동까지 확인하고, 키보드 Tab/Enter/Space, `focus-visible`, 오류 회복, 200% 글자 확대, reduced motion, 콘솔 오류, 이미지 로딩을 각각 기록합니다. 자동 검사·브라우저 관찰·사람의 콘텐츠/기기 검토를 서로 대신하는 증거로 사용하지 않습니다.

## 9. 수용 기준

- [x] 사용자가 제공한 `$ui-ux-pro-max` 경로를 실제로 전체 로드하고 검색 스크립트 실행 가능성을 확인함.
- [x] 초기 감사와 최종 검수가 별도 문서·증거로 기록되고, P0는 0건이며 P1은 구현 전에 해결됨.
- [x] 첫 화면에서 학습 목표와 `활동 시작하기`가 첫 주요 흐름 안에 보임.
- [x] 모든 단계에서 현재 질문·선택 상태·피드백·다음 행동이 시각적·텍스트적으로 분명함.
- [x] 6개 미션, 복수 정답, 판단 보류, 최초 판단·근거·수정 결과 기록이 기존 의미대로 동작함.
- [x] 주요 단계 CTA에만 `gi-pulse`가 있고 reduced motion에서는 정적 강조로 대체됨.
- [x] 모든 상호작용 요소에 논리적 Tab 순서, `:focus-visible`, Enter/Space 동작, 최소 44px 터치 영역이 있음.
- [x] 색만으로 선택·성공·어색함·오류를 전달하지 않으며 상태 텍스트와 의미 있는 구조가 함께 있음.
- [x] 320/375/768/1280px 및 200% 글자 확대에서 가로 스크롤과 CTA 가림이 없음.
- [x] 라이트 모드만 유지하고 `prefers-color-scheme: dark`나 학생용 음성 기능을 추가하지 않음.
- [x] 외부 URL·네트워크·저장소·학생 식별 정보가 추가되지 않음.
- [x] 업데이트 내역에 실제 개선 날짜와 짧은 변경 내용이 추가됨.
- [x] 이미지 자산 유지·생성 보류 판정, alt 결정, 권리·편향 검토가 기록됨.
- [x] lint, typecheck, 단위/컴포넌트 테스트, a11y, 줄 수, build, release, E2E 결과를 각각 기록함. 기본 E2E는 포트 충돌로 보류했고 대체 로컬 base URL 8/8은 통과함.
- [x] `28081ca`를 `main`에 커밋·푸시하고 GitHub Pages 배포와 CI 성공을 확인함. 공개 주소·HTML·CSS·JS·모바일 렌더링 증거를 별도 릴리스 문서에 기록함.
- [x] VoiceOver 검증은 수행하거나 통과 증거로 보고하지 않음. 태블릿·실제 보조공학·교과 검수는 사람 검토 pending으로 별도 표시함.

## 10. 롤백 계획

- 구현 전 기준 커밋은 `f9c67abdfe4453c376d8917f70f1cbbaf12c80c6`이며 시작 시 `main`은 `origin/main`과 동기화되고 변경 사항이 없었습니다.
- 구현·배포 기준 커밋은 `28081ca625ec356b982c862a594360eec846f6db`입니다. 문제가 생기면 변경 목록에 포함된 파일과 배포 커밋을 기준으로 되돌리고, 사용자의 기존 변경을 broad reset이나 전체 checkout으로 덮지 않습니다.
- 새 `src/assets/generated/*-v2.*` 파일은 import를 제거한 뒤에도 원본을 보존합니다. 생성 자산은 권리 장부와 함께 판단하며, 사실성·편향 문제가 있으면 삭제 대신 먼저 참조를 제거하고 검토 상태를 남깁니다.
- `work/`의 계획·Stage 0·감사·자산·최종 보고서는 실행 이력으로 남기되, 코드 롤백과 문서 롤백을 같은 상태로 간주하지 않습니다.

## 11. 재개 조건

사용자가 직접 호출한 `/Users/kimhongnyeon/.agents/skills/ui-ux-pro-max/SKILL.md`와 `scripts/search.py`를 확인하여 재개 조건을 충족했습니다. 초기 감사·디자인 시스템·구현·검증·커밋·푸시·GitHub Pages 배포까지 완료했으며, 현재 남은 것은 사용자의 실제 Safari/태블릿/보조공학·교과 검토입니다. 기존 기능·콘텐츠·자산·의존성은 리디자인 범위를 벗어나 임의로 바꾸지 않았습니다. 상세 배포 증거는 [education-webapp-redesign-release-evidence.md](./education-webapp-redesign-release-evidence.md)에 있습니다.
