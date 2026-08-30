# 말높임 상황 조정실 — 최종 리디자인 감사

**감사일:** 2026-08-30 (Asia/Seoul)
**대상:** Vite + React 19 정적 앱 `/`
**기준 시스템:** [design-system/MASTER.md](../design-system/MASTER.md)
**초기 감사:** [education-webapp-redesign-audit.md](./education-webapp-redesign-audit.md)

## 초기 발견 사항의 해결 상태

| 우선순위 | 초기 발견 | 최종 판정 | 반영 위치 |
|---|---|---|---|
| P1 | 첫 화면 정보가 한 카드에 평평하게 쌓이고 CTA가 아래에 묻힘 | resolved | `EntranceScreen.tsx`의 hero/details 분리, CTA를 목표 설명 바로 아래로 이동 |
| P1 | 미션 번호가 자동 목록 번호와 텍스트 번호로 중복 표시됨 | resolved | `EntranceScreen.tsx`의 단일 `mission-number` 표시와 `list-style: none` |
| P1 | 모바일 헤더 도구가 불안정하게 줄바꿈됨 | resolved | `responsive.css`의 명시적 2행·2열 보조 도구 레이아웃 |
| P2 | 진행 표시가 숫자만 보여 단계 의미를 파악하기 어려움 | resolved | `ProgressSteps.tsx`의 `미션 n / 6`, `현재 단계`, `aria-label`, 완료/현재 상태 |
| P2 | 카드·질문·선택·피드백의 시각적 역할이 평평함 | resolved | 의미 토큰, `components.css`의 질문 그룹·상태 피드백·표현 카드 |
| P2 | 학습 화면에서 현재 미션 맥락과 진행이 분리됨 | resolved | `ExpressionWorkbench.tsx`의 현재 상황 요약 + 진행 프레임 |
| P3 | 장식 자산 교체 필요성 | preserved | 기존 내부 제작 SVG를 유지하고 `education-webapp-redesign-assets.md`에 기록 |

P0는 없었고, 초기 P1은 모두 해결했습니다.

## 시각·반응형 관찰

- Playwright Chromium 캡처를 최종 상태에서 320×568, 375×812, 768×900, 1280×900으로 생성했습니다: `/private/tmp/honorific-final-small.png`, `/private/tmp/honorific-final-mobile.png`, `/private/tmp/honorific-final-tablet.png`, `/private/tmp/honorific-final-desktop.png`.
- 최종 입구 화면에서 320px에서도 CTA·예상 시간·여섯 미션·기록 안내가 모두 보이고, 미션 번호가 한 번만 표시됩니다.
- 768px부터 hero와 설명/장면이 2열로 정렬되고, 375px 이하에서는 장면 → 목표/CTA → 미션 → 기록 안내의 단일 열 흐름으로 바뀝니다.
- 학습 화면 캡처(`/private/tmp/honorific-final-workbench.png`)에서 현재 상황 요약, `1 / 6 미션`, `현재 단계 · 상황판`, 선택 블록, 비활성 다음 CTA가 한 화면의 위계로 확인됩니다.
- 320px·200% 글자 확대에서는 공식 learner E2E가 가로 넘침 없음과 CTA 노출을 확인했습니다.

## 자동화·브라우저 검증

| 검사 | 결과 | 비고 |
|---|---|---|
| `npm run lint` | PASS | exit 0 |
| `npm run typecheck` | PASS | exit 0 |
| `npm run test:run` | PASS | 15 files, 106 tests |
| `npm run test:a11y` | PASS | 2 tests, serious/critical 0건; jsdom canvas 기존 stderr 경고만 있음 |
| `npm run check:lines` | PASS | 모든 TS·TSX·CSS 파일 500줄 미만 |
| `npm run build` | PASS | Vite production build 완료 |
| `npm run test:release` | PASS | 1 file, 5 tests |
| Impeccable detector | PASS | 변경 UI 대상 JSON 결과 `[]` |
| 일회성 Playwright config + 현재 개발 서버 | PASS | 8 tests: learner flow·키보드·320px·200%·reduced-motion |
| `npm run test:e2e` 기본 설정 | 환경 보류 | 4173 포트가 다른 저장소 `production-distribution-trace-center` 서버를 제공해 Pages base path가 404가 됨. 해당 프로세스는 종료하지 않았고, 앱 5180 서버를 가리킨 대체 실행은 8/8 통과 |

## 접근성·모션 확인

- skip link와 `main#main-content`를 추가했습니다.
- 선택지는 기존 `fieldset`·`legend`·`aria-pressed`를 유지하고, 모든 버튼·칩은 최소 44px 목표와 명시적 focus ring을 가집니다.
- `gi-pulse`는 기존 필수 단계 CTA 범위를 유지하며, OS reduced motion과 화면 토글에서는 애니메이션 대신 정적 3px 외곽선으로 표시됩니다.
- 상태는 색상만으로 전달하지 않고 제목·근거 문장·선택 상태를 함께 제공합니다.
- VoiceOver 구현·검증은 프로젝트 규칙에 따라 수행하지 않았습니다. 실제 Safari·태블릿·보조공학 기기·교과 담당자의 수동 검토는 별도 pending입니다.

## 자산·범위 판정

- 기존 7개 내부 제작 SVG는 모두 보존했습니다. `OPENAI_API_KEY`가 없어 새 이미지 생성은 실행하지 않았고, 의미·사실성을 가진 자산을 임의로 교체하지 않았습니다.
- 콘텐츠 검수 문장, reducer 상태 전이, 점수·순위 없음, 저장 없음, 음성 없음, 라이트 모드 고정, 외부 의존성 없음은 유지했습니다.
- 커밋·푸시·배포·HVC 등록은 요청 범위가 아니므로 실행하지 않았습니다.
