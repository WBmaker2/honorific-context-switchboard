# Honorific Context Switchboard Implementation Plan

> **상태:** 구현 전 계획 승인 대기. 이 문서는 실행 가능한 구현 순서만 정의하며 코드, 패키지 설치, Git 초기화, 커밋, 푸시, 배포, HVC 등록을 수행하지 않는다.

| 항목 | 내용 |
|---|---|
| 작성일 | 2026-08-28 |
| 프로젝트 | 말높임 상황 조정실 |
| 대상 | 초등 3~6학년 |
| 교과 | 국어 |
| 권장 활동 시간 | 15~25분 |
| 미래 프로젝트 루트 | /Volumes/ External Drive 256G/Dev2/codex/honorific-context-switchboard |
| 계획 문서 | /Volumes/ External Drive 256G/Dev2/codex/vibecoding-lab/docs/superpowers/plans/2026-08-28-honorific-context-switchboard-implementation-plan.md |
| 구현 여부 | 구현하지 않음 |
| 배포 여부 | 배포하지 않음 |

**Goal:** 학생이 상대와 장소, 말하기 목적을 함께 살펴 여러 자연스러운 높임 표현을 비교하고 뜻은 통하지만 상황에 어색한 표현을 수정하는 무음 정적 국어 학습 앱을 만든다.

**Architecture:** Vite + React + TypeScript 정적 SPA에서 검수된 고정 미션 데이터, 순수 판정 함수, useReducer 세션 상태, 단계별 화면을 분리한다. 학생 응답은 현재 탭 메모리에만 두고 서버, 로그인, 외부 AI, 분석 SDK, 광고, 쿠키, localStorage, sessionStorage를 사용하지 않는다.

**Tech Stack:** Vite, React, TypeScript, CSS, Vitest, React Testing Library, user-event, vitest-axe, Playwright, axe-core, 정적 SVG와 이미지 생성 모델로 제작한 로컬 자산.

**Visual Thesis:** 밝은 학교·마을 대화 교환대를 사용하며 사람의 나이·직업·외모로 답을 추측하게 하지 않는다. 관계와 장소는 글자·아이콘·역할 라벨로 명시한다.

---

## 1. 계획 경계와 승인 게이트

- 이 문서 작성은 구현 승인이나 출시 승인이 아니다.
- 구현 시작 전 교과 내용, 어린이용 문구, 고정 미션의 정답·복수 정답·판단 보류 규칙을 교사 또는 교과 검수자가 승인한다.
- 이미지가 필요한 화면은 구현 단계에서 이미지 생성 모델로 맥락에 맞는 자산을 만들고 **docs/image-rights-ledger.md**에 프롬프트, 생성일, 파일명, 사용 위치를 기록한다.
- 학생용 VoiceOver, 음성 내레이션, TTS, 녹음은 범위에서 제외한다. 키보드, 의미 있는 HTML, 포커스, 자동 접근성 검사는 유지하되 VoiceOver 수동 검증은 계획과 완료 기준에서 제외한다.
- 구현 오케스트레이터가 gpt-5.6-sol 또는 gpt-5.6-terra이면 실제 코딩 담당 하위 에이전트는 gpt-5.6-luna를 사용한다. 사용할 수 없을 때만 5.3 Codex Spark를 사용한다.
- 푸시, GitHub Pages, HVC 등록은 로컬 검증 완료 뒤 사용자의 별도 출시 승인으로만 진행한다.

## 2. 학습 계약과 비중복성

### 2.1 학습 계약

- 학생은 누구에게, 어디에서, 어떤 목적으로 말하는지 먼저 확인한다.
- 학생은 친근한 말과 공손한 말을 상황에 따라 선택하되 사람의 가치 차이로 설명하지 않는다.
- 학생은 같은 상황에서 가능한 여러 자연스러운 표현을 인정한다.
- 학생은 지나치게 딱딱하거나 뜻이 달라진 표현을 구분하고 수정 이유를 설명한다.
- 결과는 점수, 속도, 등급, 순위 대신 최초 판단, 사용한 근거, 수정 결과를 보여 준다.
- 정답 하나를 강요할 수 없는 미션은 검수된 복수 해법 또는 판단 보류를 정식 결과로 인정한다.

### 2.2 기존 앱과의 구별

| 가까운 기존 영역 | 이 앱이 구현하는 핵심 행동 | 명시적으로 제외하는 행동 |
|---|---|---|
| 영어 상황 표현 교환대 | 한국어 관계·장소에 맞는 말높임과 어휘 | 영어 의사소통 기능과 상대 반응 |
| 대화 수리 신호센터 | 처음부터 상황에 맞는 높임 표현 선택 | 못 알아들었을 때 되묻기·확인하기 |
| 이야기 마음 근거 수사대 | 실제 발화의 상황 적합성 비교 | 행동·표정으로 인물 마음 추론 |

## 3. 학습 흐름 시각화

~~~mermaid
flowchart LR
    A[입구] --> B[관계·장소 확인]
    B --> C[말하기 목적 선택]
    C --> D[표현 두 개 비교]
    D --> E[상황 적합성 판단]
    E --> F[낱말·끝맺음 수정]
    F --> G[복수 표현 확인]
    G --> H[대화 기록]
~~~

- 단계가 바뀌면 **mainHeadingRef**에 프로그래밍 방식으로 초점을 옮기고 새 단계의 시작점으로 스크롤한다.
- 뒤로 가기는 직전 단계의 응답을 보존한다. 처음부터 다시 하기는 확인 대화상자 뒤 세션 메모리를 완전히 비운다.
- 새로고침하면 응답이 사라짐을 입구와 결과 화면에 어린이용 문장으로 알린다.

## 4. 고정 미션 사양

| 미션 ID | 장면 | 학생이 하는 일 | 성공 증거 |
|---|---|---|---|
| honorific-teacher-01 | 수업 중 교사에게 다시 설명 부탁 | 공손한 부탁 표현 선택 | 두 유효 표현과 명령형 의미 불일치 구분 |
| honorific-friend-02 | 친한 친구에게 같이 읽자고 제안 | 친근한 표현 선택 | 과도하게 공식적인 표현은 어색함으로 분류 |
| honorific-neighbor-03 | 이웃 어른에게 길을 묻기 | 관계와 장소에 맞는 끝맺음 선택 | 검수된 두 공손 표현 허용 |
| honorific-announcement-04 | 학교 방송으로 이동 안내 | 개인 대화와 공적 안내 구분 | 친근한 말투를 상황 어색함으로 수정 |
| honorific-grandparent-05 | 가족 어른에게 식사 여부 묻기 | 높임 어휘와 끝맺음 비교 | 교과 검수된 어휘 조합만 허용 |
| honorific-team-06 | 모둠의 역할을 친구들에게 부탁 | 강요와 부탁의 차이 비교 | 두 자연스러운 부탁 표현과 이유 완성 |

- 정확히 6개 미션을 제공한다. 런타임 무작위 생성은 하지 않는다.
- 미션 ID, 선택지 ID, 판정 ID는 코드·테스트·문서에서 동일한 문자열을 사용한다.
- 모든 미션은 **sourceNote**, **reviewStatus**, **misconceptionGuard**를 가지며 누락 시 빌드를 실패시킨다.
- 학생 이름, 실제 학급 사건, 위치, 사진, 생년월일을 입력하거나 저장하지 않는다.

### 4.1 구현 고정 표현 fixture

| 미션 | appropriate 복수 정답 | possible-but-awkward | role-mismatch |
|---|---|---|---|
| teacher | `선생님, 한 번 더 설명해 주세요.`, `선생님, 다시 설명해 주실 수 있나요?` | `선생님, 다시 설명해요.` | `다시 설명해.` |
| friend | `우리 이 책 같이 읽자.`, `같이 읽어 볼래?` | `함께 독서하시겠습니까?` | `너는 이 책을 읽어.` |
| neighbor | `죄송하지만, 도서관이 어디인지 알려 주세요.`, `도서관에 가는 길을 여쭤봐도 될까요?` | `도서관 어디예요?` | `길을 알려.` |
| announcement | `학생 여러분은 복도로 천천히 이동해 주세요.`, `학생 여러분은 복도로 천천히 이동해 주시기 바랍니다.` | `우리 이제 복도로 갈까요?` | `복도로 가지 마세요.` |
| grandparent | `할머니, 식사하셨어요?`, `할아버지, 진지 드셨어요?` | `밥 먹었어요?` | `식사하자.` |
| team | `자료 정리를 맡아 줄래?`, `자료 정리를 부탁해도 될까?` | `자료 정리를 해 주시겠습니까?` | `자료 정리해.` |

- 표의 짧은 이름은 각각 `honorific-teacher-01`부터 `honorific-team-06`까지 대응한다. `possible-but-awkward`는 사람의 예절 수준을 평가하는 말이 아니라 이 고정 장면에서의 말투 적합성만 뜻한다.
- 표현은 국어 교사 검수 전 `reviewStatus: pending`으로 둔다. 특히 가족·지역·세대별 차이가 있는 `진지` 등의 어휘는 승인 또는 교체 이력을 `content-review.md`에 기록한다.

## 5. 판정 계약

- evaluateContext는 relation, setting, speechGoal을 함께 보고 validExpressionIds를 복수 정답으로 허용한다.
- possible-but-awkward는 인격·예절 실패가 아니라 해당 상황에서 덜 자연스러운 선택으로만 설명한다.
- role-mismatch는 부탁이 명령이나 다른 뜻으로 바뀐 경우이며 문장 끝맺음 하나만으로 판단하지 않는다.
- 어휘 높임과 문장 끝맺음은 별도 featureTags로 기록하고 둘 중 필요한 부분만 수정할 수 있다.
- 지역·가정·세대에 따른 표현 차이를 인정하며 검수 목록 밖 자유 표현을 자동 오답 채점하지 않는다.

## 6. MVP 범위

**포함**

- 입구, 안내 미션 1개, 적용 미션 5개, 단계별 근거 선택, 수정 기회, 결과 기록, 다시 하기, 인쇄용 결과, 업데이트 내역.
- 마우스·터치·키보드 동등 조작, 320px 이상 반응형 화면, 200% 글자 확대, 고대비 포커스, 축소 모션.
- 모든 학습 자료와 자산을 동일 출처에서 제공하는 오프라인 친화 정적 앱.

**제외**

- 자유 입력 AI 채점, 생성형 AI 런타임 호출, 실시간 검색, 학생 계정, 서버 저장, 학급 순위, 타이머 압박, 광고, 분석.
- 실제 기기·신체·안전 결과를 보장하는 표현, 검수되지 않은 교과서 복제, 외부 이미지 핫링크.
- 다크 모드와 prefers-color-scheme 기반 테마 전환. 앱은 밝은 교실용 라이트 모드로 고정한다.
- VoiceOver 구현·검증, 학생용 음성 안내, TTS, 음성 녹음.

## 7. 핵심 타입과 순수 함수

### 7.1 TypeScript 계약

~~~ts
type MissionId = "honorific-teacher-01" | "honorific-friend-02" | "honorific-neighbor-03" | "honorific-announcement-04" | "honorific-grandparent-05" | "honorific-team-06";
type Relation = "teacher" | "friend" | "neighbor-adult" | "public-audience" | "family-adult" | "peer-group";
type Setting = "classroom" | "playground" | "neighborhood" | "school-broadcast" | "home" | "group-work";
type SpeechGoal = "request" | "suggest" | "ask" | "announce";
type Fit = "appropriate" | "possible-but-awkward" | "role-mismatch";
interface KoreanExpression { readonly id: string; readonly text: string; readonly featureTags: readonly string[]; readonly validContextIds: readonly string[]; readonly fitOverrides: Readonly<Record<string, Fit>>; }
interface HonorificMission { readonly id: MissionId; readonly relation: Relation; readonly setting: Setting; readonly speechGoal: SpeechGoal; readonly contextText: string; readonly expressionIds: readonly string[]; readonly validExpressionIds: readonly string[]; readonly sourceNote: string; readonly reviewStatus: "pending" | "approved"; readonly misconceptionGuard: string; }
interface HonorificEvaluation { readonly accepted: boolean; readonly fit: Fit; readonly featureEvidence: readonly string[]; readonly alternativeIds: readonly string[]; readonly evidenceKeys: readonly string[]; }
type SessionStep = "INTRO" | "CONTEXT" | "GOAL" | "COMPARE" | "FIT" | "REPAIR" | "ALTERNATIVES" | "REPORT";
~~~

### 7.2 단일 판정 경계

- **src/domain/honorificEvaluator.ts**만 정오·충족·판단 보류를 계산한다.
- 컴포넌트는 정답 배열을 직접 조회하지 않고 evaluateContext(), evaluateExpressionFit(), evaluateRepair(), listValidAlternatives()의 결과만 렌더링한다.
- **src/content/validateContent.ts**는 6개 미션, ID 유일성, 참조 무결성, 최소 복수 해법, 어린이용 피드백, 검수 메타데이터를 검사한다.
- 잘못된 콘텐츠는 개발·빌드 시 예외로 중단하고, 학생 화면에서 임의로 추측해 복구하지 않는다.

## 8. 예상 파일 구조와 책임

~~~text
honorific-context-switchboard/
  .github/workflows/ci.yml
  .github/workflows/deploy-pages.yml
  package.json
  vite.config.ts
  vitest.config.ts
  playwright.config.ts
  eslint.config.js
  tsconfig.json
  index.html
  public/favicon.svg
  scripts/check-file-lines.mjs
  src/main.tsx
  src/app/App.tsx
  src/app/sessionReducer.ts
  src/app/sessionReducer.test.ts
  src/domain/types.ts
  src/domain/honorificEvaluator.ts
  src/domain/honorificEvaluator.test.ts
  src/content/missions.ts
  src/content/missions.test.ts
  src/content/validateContent.ts
  src/content/validateContent.test.ts
  src/features/honorific-switchboard/EntranceScreen.tsx
  src/features/honorific-switchboard/ExpressionWorkbench.tsx
  src/features/honorific-switchboard/FeedbackPanel.tsx
  src/features/report/LearningReport.tsx
  src/features/report/print.css
  src/components/ActionButton.tsx
  src/components/ModalDialog.tsx
  src/components/ProgressSteps.tsx
  src/components/UpdateHistoryButton.tsx
  src/components/UpdateHistoryDialog.tsx
  src/accessibility/AccessibilityToolbar.tsx
  src/update/updateHistory.ts
  src/assets/generated/inclusive-conversation-switchboard.webp
  src/styles/tokens.css
  src/styles/app.css
  src/styles/motion.css
  src/test/setup.ts
  tests/a11y/app.a11y.test.tsx
  tests/privacy/runtime-boundary.test.ts
  tests/release/pages-assets.test.ts
  e2e/learner-flow.spec.ts
  e2e/keyboard.spec.ts
  e2e/mobile-reduced-motion.spec.ts
  docs/content-review.md
  docs/image-rights-ledger.md
  docs/qa/acceptance-checklist.md
~~~

- 기능 파일이 500줄에 가까워지면 미션 화면, 판정, 피드백, 보고서를 즉시 분리한다.
- TS, TSX, CSS 파일은 각각 500줄 미만이어야 하며 **npm run check:lines**가 위반 파일 경로를 출력하고 실패한다.
- 콘텐츠 데이터와 판정 코드는 서로 import할 수 있지만 UI 컴포넌트에서 콘텐츠 내부 정답 필드를 직접 읽지 않는다.

## 9. 화면과 상태 전이

1. **입구** — 말높임은 사람의 높고 낮음이 아니라 상황과 관계를 고려하는 표현 선택이라고 안내한다.
2. **상황판** — 상대 역할·장소·말하기 목적을 세 줄로 확인한다.
3. **표현 비교** — 두 문장을 나란히 읽고 같아진 뜻과 달라진 느낌을 선택한다.
4. **적합성 판단** — 잘 맞음·뜻은 통하지만 어색함·뜻이 달라짐을 구분한다.
5. **수정판** — 검수된 낱말 또는 끝맺음 블록 하나를 바꾼다.
6. **다른 표현** — 같은 상황에서 가능한 두 자연스러운 표현을 확인한다.
7. **대화 기록** — 상황·처음 표현·수정 표현·근거를 미션별로 보여 준다.

**SessionState 공통 규칙**

- step은 정의된 전이표를 통해서만 바뀐다.
- missionIndex 범위는 0부터 5까지다.
- 현재 미션 응답, 최초 판단, 근거, 수정 기록은 불변 업데이트한다.
- COMPLETE 이후에는 답을 바꾸지 못하고 다시 보기와 인쇄만 허용한다.
- 알 수 없는 action, 범위를 벗어난 missionIndex, 이전 revision 응답은 상태를 바꾸지 않는다.

## 10. 시각·접근성·자산 계획

- 기본 본문 16px 이상, 줄 간격 1.6 이상, 터치 목표 44×44 CSS px 이상을 유지한다.
- 색만으로 상태를 구분하지 않는다. 선택 상태는 체크 아이콘, 굵기, 테두리, **선택됨** 텍스트와 aria-pressed를 함께 사용한다.
- 필수 다음 행동인 **상황에 대어 보기**, **수정 표현 확인**에만 gi-pulse를 사용한다.
- prefers-reduced-motion: reduce에서는 이동과 맥박을 제거하고 3px 고정 외곽선과 **필수** 배지로 대체한다.
- 업데이트 내역은 헤더의 작은 버튼으로 모든 단계에서 열 수 있고 닫으면 원래 초점으로 돌아간다. 최초 항목은 **2026-08-28 — 구현 계획 확정**이며 실제 수정 때마다 최신 날짜를 앞에 추가한다.
- 320×568, 375×812, 768×1024, 1280×800에서 주요 행동이 긴 설명 아래 묻히지 않도록 현재 할 일과 CTA를 먼저 배치한다.
- 이미지를 숨기거나 로드하지 못해도 제목, 지시, 선택지, 판정, 보고서를 완주할 수 있어야 한다.

**생성 자산**

- **src/assets/generated/inclusive-conversation-switchboard.webp** — 나이·직업 고정관념을 과장하지 않는 밝은 대화 공간.
- **src/assets/generated/context-scenes/*.webp** — 학교·놀이터·동네·가정·모둠 장면, 이미지 안 말풍선 텍스트 없음.
- 관계·장소·목적은 이미지가 아니라 명시적 텍스트와 아이콘으로 제공한다.

## 11. 오류·개인정보·안전 처리

- ErrorBoundary는 어린이용 **활동을 다시 불러오지 못했어요** 문장과 **처음부터 다시 하기**만 제공하며 기술 스택이나 원시 오류를 노출하지 않는다.
- window.fetch, XMLHttpRequest, WebSocket, EventSource, sendBeacon을 런타임 경계 테스트에서 차단·감시하고 외부 요청 0건을 요구한다.
- localStorage, sessionStorage, IndexedDB, document.cookie 쓰기를 금지한다.
- 인쇄 결과에는 이름 입력란, 식별자, 브라우저 메타데이터를 넣지 않는다.
- 교육 모형은 실제 세계 전체를 보장하지 않는다는 한계를 해당 피드백과 교사용 검수 문서에 명시한다.

## 12. TDD 구현 순서

### Task 0 — 계획 고정과 저장소 준비

**미래 파일:** README.md, package.json, 설정 파일, docs/content-review.md.

- [ ] 이 계획을 새 프로젝트 루트에 복사하고 SHA-256을 원본과 대조한다.
- [ ] package scripts를 dev, build, lint, typecheck, test:run, test:a11y, test:e2e, check:lines, verify로 고정한다.
- [ ] vite.config.ts는 개발 base를 /, production base를 /honorific-context-switchboard/로 고정하고 playwright.config.ts의 baseURL은 preview 서버와 같은 하위 경로를 사용한다.
- [ ] scripts/check-file-lines.mjs는 src와 tests의 TS·TSX·CSS 파일을 검사해 500줄 이상이면 파일 경로와 줄 수를 출력하고 종료 코드 1을 반환한다.
- [ ] Git 초기화·원격 생성은 구현 승인 뒤에만 한다.
- [ ] 미래 커밋: **chore: scaffold honorific-context-switchboard**

### Task 1 — 콘텐츠 스키마와 검수기

**RED:** src/content/missions.test.ts, src/content/validateContent.test.ts를 먼저 작성한다.

- [ ] 6개 미션, ID 유일성, 모든 참조, 검수 상태, 오개념 방지 문구가 없을 때 각각 실패하게 한다.
- [ ] 각 미션에 validExpressionIds 2개 이상, possible-but-awkward와 role-mismatch 사례 각각 1개 이상, 검수 메모가 있는지 검사한다.
- [ ] 실패를 확인한 뒤 missions.ts와 validateContent.ts의 최소 구현을 작성한다.
- [ ] 미래 커밋: **feat: define reviewed honorific-switchboard missions**

### Task 2 — 순수 판정 함수

**RED:** src/domain/honorificEvaluator.test.ts에 정상·경계·복수 해법·판단 보류·잘못된 입력 사례를 먼저 작성한다.

- [ ] 복수 적합 표현 10건, 어색하지만 가능한 표현 6건, 의미 역할 불일치 6건, 낱말·끝맺음 최소 수정 6건을 고정한다.
- [ ] 컴포넌트 없이 순수 함수만으로 여섯 미션의 기대 결과를 재현한다.
- [ ] mutation 없이 readonly 입력을 처리하고 결과에 어린이용 evidenceKeys를 반환한다.
- [ ] 미래 커밋: **feat: add deterministic honorific-switchboard evaluator**

### Task 3 — 세션 reducer와 전이 잠금

**RED:** sessionReducer.test.ts에서 건너뛰기, 오래된 응답, 완료 뒤 수정, 재시작을 먼저 실패시킨다.

- [ ] 허용 전이만 통과시키고 필수 응답이 없으면 다음 단계로 가지 않는다.
- [ ] back은 응답을 보존하고 restartConfirmed는 초기 상태를 새 객체로 만든다.
- [ ] 새로고침 복구나 영구 저장은 구현하지 않는다.
- [ ] 미래 커밋: **feat: add guarded learning session**

### Task 4 — 앱 셸과 입구

**RED:** EntranceScreen과 App의 컴포넌트 테스트를 먼저 작성한다.

- [ ] 학습 목표, 6개 미션, 예상 시간, 저장하지 않음, 업데이트 내역을 화면에 표시한다.
- [ ] Enter와 Space로 시작하며 시작 후 mainHeadingRef에 초점이 이동한다.
- [ ] 작은 화면에서 핵심 시작 버튼이 첫 뷰포트의 주요 흐름 안에 보인다.
- [ ] 미래 커밋: **feat: build 말높임 상황 조정실 entrance**

### Task 5 — 핵심 학습 화면

**RED:** ExpressionWorkbench.test.tsx에서 실제 학생 행동 순서를 먼저 작성한다.

- [ ] 관계·장소·목적을 모두 확인해야 표현 비교가 열리고, 적합성 판단 후 한 블록 수정과 대안 비교를 완료하는지 검증한다.
- [ ] 클릭, 터치, Tab/Shift+Tab, Enter/Space로 같은 결과를 만든다.
- [ ] 오답은 정답만 공개하지 않고 확인할 근거와 한 번의 수정 기회를 제공한다.
- [ ] 미래 커밋: **feat: implement honorific-switchboard learner flow**

### Task 6 — 결과 기록·인쇄·업데이트 내역

**RED:** LearningReport와 UpdateHistoryDialog 테스트를 먼저 작성한다.

- [ ] 최초 판단→근거→수정 결과를 미션별로 보여 주며 점수와 순위를 만들지 않는다.
- [ ] 인쇄 CSS는 A4 세로, 검정 텍스트, 흰 배경, 제어 버튼 숨김을 보장한다.
- [ ] 대화상자는 Escape와 닫기 버튼을 지원하고 닫은 뒤 호출 버튼으로 초점을 복원한다.
- [ ] 미래 커밋: **feat: add evidence report and update history**

### Task 7 — 시각 자산·라이트 모드·모션

**RED:** 자산 manifest와 모션 CSS 테스트를 먼저 작성한다.

- [ ] 이미지 생성 모델로 승인된 자산만 만들고 로컬 파일과 권리 장부의 1:1 대응을 검사한다.
- [ ] 이미지 속 글자·정답·색상만으로 전달되는 정보가 없도록 한다.
- [ ] gi-pulse 대상은 두 필수 버튼으로 제한하고 축소 모션에서 animation-name이 none인지 검사한다.
- [ ] 미래 커밋: **feat: add reviewed classroom visual system**

### Task 8 — 접근성·개인정보·E2E

**RED:** 아래 E2E와 경계 테스트를 먼저 작성한다.

- 교사 부탁 미션을 두 유효 표현으로 각각 완료한다.
- 친구 상황에서 지나치게 공식적인 표현을 어색함으로 분류한다.
- 학교 방송에서 친근한 표현을 공적 안내 표현으로 수정한다.
- 키보드만으로 표현 비교·적합성·수정 블록을 선택한다.
- 6개 미션 뒤 보고서가 사람을 예절 점수로 평가하지 않는다.
- 320px와 200% 확대에서 긴 한국어 문장이 잘리지 않는다.
- 축소 모션에서 말풍선 전환과 gi-pulse가 제거된다.
- 음성·마이크·외부 요청·브라우저 저장이 없다.

- [ ] 자동 axe 검사에서 serious와 critical 위반 0건을 요구한다.
- [ ] Playwright는 Pages 하위 경로를 위해 page.goto('./')를 사용한다.
- [ ] 320px와 375px에서 document.documentElement.scrollWidth가 clientWidth를 넘지 않는다.
- [ ] VoiceOver 수동 검증은 실행하거나 완료로 보고하지 않는다.
- [ ] 미래 커밋: **test: verify learner flow and privacy boundary**

### Task 9 — 출시 준비와 HVC

- [ ] npm run verify가 모두 통과한 뒤에만 별도 출시 승인을 요청한다.
- [ ] 승인 후 WBmaker2/honorific-context-switchboard 저장소, main 브랜치, Pages build_type=workflow를 사용한다.
- [ ] GitHub Actions 성공 뒤 https://wbmaker2.github.io/honorific-context-switchboard/ 에서 제목, favicon, HTML 참조 자산, 콘솔 오류 0건, 실제 학습 흐름, 375px 화면을 확인한다.
- [ ] HVC 관리자 등록과 정적 갤러리 동기화는 공개 앱 확인 뒤 별도 단계로 수행한다.
- [ ] 최종 보고에는 배포 URL과 https://www.vibehong.shop/ 확인 링크를 클릭 가능하게 제공한다.
- [ ] 미래 커밋: **docs: record honorific-context-switchboard release evidence**

## 13. 검증 명령과 기대 결과

모든 명령은 미래 프로젝트 루트에서 실행한다.

    npm run lint
    npm run typecheck
    npm run test:run
    npm run test:a11y
    npm run check:lines
    npm run build
    npm run test:e2e
    npm run verify
    git diff --check

기대 결과:

- lint와 typecheck 오류 0건.
- 단위·컴포넌트 테스트 실패 0건, 6개 미션과 모든 음성·네트워크 금지 경계 포함.
- 자동 접근성 serious/critical 위반 0건.
- src와 tests의 TS, TSX, CSS 파일 500줄 이상 0개.
- dist/index.html과 해시 자산 생성, base URL이 /honorific-context-switchboard/로 빌드됨.
- 아래 명시한 E2E 시나리오 전부 통과.
- git diff --check 출력 없음.

## 14. 앱별 완료 기준

1. 모든 상황에 검수된 적합 표현이 두 개 이상 있다.
2. possible-but-awkward와 role-mismatch를 서로 다른 피드백으로 처리한다.
3. 사람의 나이·직업·가족 관계를 우열이나 복종으로 설명하지 않는다.
4. 자유 입력을 자동 채점하거나 지역 표현을 오답으로 만들지 않는다.
5. 학생용 오디오·TTS·녹음 없이 전체 활동이 완성된다.

## 15. 사람 검수와 증거 경계

- **자동화로 증명:** 타입, 순수 판정, 콘텐츠 무결성, 키보드 흐름, 축소 모션, 가로 넘침, 개인정보·네트워크 경계, 빌드 자산.
- **사람 검수 필요:** 교과 정확성, 어린이 문장 난이도, 생성 이미지의 맥락·편향·권리, 실제 태블릿 가독성.
- **추가 승인:** 국어 교사 또는 한국어 표현 검수자가 말높임 용어, 복수 표현, 가족·지역 다양성 문구를 승인해야 한다.
- **명시적 제외:** VoiceOver 구현 및 검증.
- 자동화 통과를 인간 교과 검수, 출시 승인, 공개 배포, HVC 등록 완료로 표현하지 않는다.

## 16. 계획 자체 검토

- [x] TBD, TODO, placeholder, 임시 콘텐츠가 없다.
- [x] 여섯 미션 ID와 타입·테스트·화면 명칭이 일치한다.
- [x] 복수 정답과 판단 보류가 필요한 곳에서 단일 정답을 강요하지 않는다.
- [x] 모든 경로가 무로그인·무서버·무학생 개인정보 원칙을 지킨다.
- [x] 필수 버튼 두 개만 gi-pulse를 사용하고 축소 모션 대체가 있다.
- [x] 이미지 생성 자산과 프로그램 SVG의 역할이 분리되어 있다.
- [x] 구현, 테스트 실행, 커밋, 배포를 아직 수행하지 않았다고 기록한다.

## 17. 구현 인계

구현 승인 후 Task 0부터 순서대로 진행한다. 각 기능 Task는 **실패 테스트 작성 → 의도한 실패 확인 → 최소 구현 → 통과 확인 → 관련 파일만 커밋** 순서를 지킨다. 한 Task의 검증이 실패한 채 다음 Task로 넘어가지 않는다.
