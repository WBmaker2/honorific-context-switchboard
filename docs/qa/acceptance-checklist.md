# 인수 점검 목록 (acceptance-checklist)

출시 승인 요청 전에 `npm run verify` 결과와 아래 항목을 함께 확인한다. 자동화 항목은 명령 실행으로, 사람 검수 항목은 검수자 서명으로 완료 표시한다.

## 자동화로 증명

- [ ] `npm run lint` — 오류 0건
- [ ] `npm run typecheck` — 오류 0건
- [ ] `npm run test:run` — 단위·컴포넌트 테스트 실패 0건 (6개 미션 무결성 + 음성·네트워크·저장 금지 경계 포함)
- [ ] `npm run test:a11y` — axe serious/critical 위반 0건
- [ ] `npm run check:lines` — 500줄 이상 TS·TSX·CSS 파일 0개
- [ ] `npm run build` — dist 생성, base `/honorific-context-switchboard/`
- [ ] `npm run test:release` — dist/index.html·해시 자산·동일 출처 자산 검사 통과
- [ ] `npm run test:e2e` — 학습 흐름·키보드·320px 넘침·축소 모션 E2E 통과
- [ ] `git diff --check` — 출력 없음

## 사람 검수 필요 (출시 전 필수)

- [ ] 국어 교사 또는 교과 검수자가 6개 미션 문장·복수 정답·판단 보류 규칙 승인 (`docs/content-review.md` 서명)
- [ ] 어린이용 문구 난이도 확인 (초등 3~6학년)
- [ ] 생성/작성 이미지의 맥락·편향·권리 확인 (`docs/image-rights-ledger.md`)
- [ ] 실제 태블릿 기기 가독성 확인

## 완료 기준 (계획 §14)

- [ ] 모든 상황에 검수된 적합 표현 2개 이상
- [ ] possible-but-awkward와 role-mismatch가 서로 다른 피드백으로 처리됨
- [ ] 사람의 나이·직업·가족 관계를 우열이나 복종으로 설명하지 않음
- [ ] 자유 입력 자동 채점 없음, 지역 표현 오답 처리 없음
- [ ] 학생용 오디오·TTS·녹음 없이 전체 활동 완주 가능

## 명시적 제외

- VoiceOver 수동 검증 (계획 §1에 따라 범위 제외)
- 다크 모드
- 새로고침 복구·영구 저장
