# 말높임 상황 조정실 (Honorific Context Switchboard)

초등 3~6학년 국어 학습용 정적 웹 앱입니다. 학생은 **누구에게, 어디에서, 어떤 목적으로** 말하는지 먼저 확인하고, 같은 뜻을 지닌 여러 자연스러운 높임 표현을 비교한 뒤, 뜻은 통하지만 상황에 어색한 표현을 검수된 낱말·끝맺음 블록으로 고쳐 봅니다.

- 결과는 점수·순위·등급이 아니라 **최초 판단, 근거, 수정 결과**의 기록으로 남습니다.
- 검수된 복수 정답과 판단 보류를 정식 결과로 인정하며, 사람의 가치를 우열로 설명하지 않습니다.

## 실행

```bash
npm install
npm run dev        # http://localhost:5173
```

## 검증

```bash
npm run lint
npm run typecheck
npm run test:run       # 단위·컴포넌트 테스트
npm run test:a11y      # 자동 접근성 검사 (serious/critical 0건)
npm run check:lines    # TS·TSX·CSS 500줄 미만 검사
npm run build          # base /honorific-context-switchboard/
npm run test:release   # dist 산출물 검사 (빌드 후 실행)
npm run test:e2e       # Playwright (preview 서버 자동 기동)
npm run verify         # 위 전부
```

## 경계 (기능이 아니라 원칙)

- 서버·로그인·외부 AI·분석 SDK·광고·쿠키가 없습니다.
- 학생 응답은 **현재 탭 메모리에만** 존재합니다. localStorage·sessionStorage·IndexedDB·쿠키를 쓰지 않으므로 새로고침하면 응답이 사라집니다(입구와 결과 화면에 안내 문구 표시).
- `window.fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon` 호출은 런타임 경계 테스트(`tests/privacy/runtime-boundary.test.ts`)가 0건을 요구합니다.
- 마이크·음성 안내·TTS·녹음은 없습니다. VoiceOver 수동 검증은 계획 범위에서 명시적으로 제외했습니다.
- 다크 모드 없음: 밝은 교실용 라이트 모드 고정.
- 런타임 무작위 미션 생성 없음: 검수된 6개 고정 미션만 제공합니다.

## 콘텐츠 검수 상태

2026-08-29에 6개 고정 미션 전체가 검수 승인되어 모든 `reviewStatus`가 `approved`입니다(진지·드시다 포함 현재 문장 유지). 승인 이력과 판단 보류 규칙은 [docs/content-review.md](docs/content-review.md), 생성 자산 권리 기록은 [docs/image-rights-ledger.md](docs/image-rights-ledger.md)에 있습니다. 새 미션을 추가할 때는 검수 승인 후 `approved`로 등록합니다.

## 구조

- `src/domain` — 타입과 순수 판정 함수(정오·충족·판단 보류의 단일 경계)
- `src/content` — 검수된 고정 미션 데이터와 무결성 검사기
- `src/app` — useReducer 세션 상태와 전이 잠금
- `src/features` — 입구·학습 화면·결과 기록
- `tests` — 단위·컴포넌트·접근성·개인정보 경계·릴리스 산출물 검사
- `e2e` — Playwright 학습자 흐름

구현 계획: [2026-08-28-honorific-context-switchboard-implementation-plan.md](2026-08-28-honorific-context-switchboard-implementation-plan.md)
