# 인수 점검 목록 (acceptance-checklist)

출시 승인 요청 전에 `npm run verify` 결과와 아래 항목을 함께 확인한다. 자동화 항목은 명령 실행으로, 사람 검수 항목은 검수자 서명으로 완료 표시한다.

## 자동화로 증명 (2026-08-28 `npm run verify` 전체 통과)

- [x] `npm run lint` — 오류 0건
- [x] `npm run typecheck` — 오류 0건
- [x] `npm run test:run` — 단위·컴포넌트 테스트 104건 실패 0건 (6개 미션 무결성 + 음성·네트워크·저장 금지 경계 포함)
- [x] `npm run test:a11y` — 입구·단계별 화면·결과 화면 axe serious/critical 위반 0건
- [x] `npm run check:lines` — 500줄 이상 TS·TSX·CSS 파일 0개
- [x] `npm run build` — dist 생성, base `/honorific-context-switchboard/`
- [x] `npm run test:release` — dist/index.html·해시 자산·동일 출처 자산 검사 5건 통과
- [x] `npm run test:e2e` — 3개 프로젝트(desktop/mobile/reduced-motion) × 8개 시나리오 = 24건 통과
- [x] `git diff --check` — 출력 없음

E2E로 검증한 시나리오: 교사 부탁 미션 두 유효 표현 각각 완료, 친구 상황 공식 표현 → 어색함 분류, 학교 방송 친근한 표현 → 공적 안내 표현 수정, 키보드 전용 흐름, 6개 미션 뒤 보고서(점수·등급·순위 없음), 320px/200% 확대 가로 넘침 0, 축소 모션에서 gi-pulse 제거.

## 사람 검수 필요 (아직 미완료)

- [x] 6개 미션 문장·복수 정답·판단 보류 규칙 승인 — 2026-08-29 프로젝트 소유자 승인 (`docs/content-review.md` 이력 참고; 독립된 국어 교사 검수를 진행할 경우 이 기록을 갱신)
- [ ] 어린이용 문구 난이도 확인 (초등 3~6학년)
- [x] 이미지 자산의 맥락·편향·권리 확인 — 프로그램 작성 SVG(장식 전용, 텍스트 없음)로 확정 (`docs/image-rights-ledger.md`)
- [ ] 실제 태블릿 기기 가독성 확인

## 완료 기준 (계획 §14)

- [x] 모든 상황에 검수된 적합 표현 2개 이상 (콘텐츠 검사기로 강제)
- [x] possible-but-awkward와 role-mismatch가 서로 다른 피드백으로 처리됨
- [x] 사람의 나이·직업·가족 관계를 우열이나 복종으로 설명하지 않음
- [x] 자유 입력 자동 채점 없음, 지역 표현 오답 처리 없음 (판단 보류로 처리)
- [x] 학생용 오디오·TTS·녹음 없이 전체 활동 완주 가능

## 명시적 제외

- VoiceOver 수동 검증 (계획 §1에 따라 범위 제외 — 실행·완료 보고하지 않음)
- 다크 모드
- 새로고침 복구·영구 저장
