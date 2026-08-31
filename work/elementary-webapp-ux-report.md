# 초등 교육용 웹앱 UX 점검·개선 보고서

- 대상: `honorific-context-switchboard`
- 점검일: 2026-08-31
- 적용 스킬: `elementary-webapp-ux-orchestrator`
- 점검 범위: 학습자 언어, 미션 회복 흐름, 반응형 화면, 접근성 회귀, 최종 리포트
- 제외 범위: VoiceOver 구현 및 검증

## 결과 요약

6개 미션의 학습·평가 계약은 유지하면서 학습자에게 보이는 행동 문구와 피드백을 쉽게 다듬었습니다. 320px headed 브라우저에서 발생하던 가로 스크롤을 제거했고, 오답 뒤 회복 행동과 최종 다음 학습 행동을 추가했습니다.

## 개선 내용

- `상황에 대어 보기` → `이 상황에 맞춰 보기`
- `상황판`, `적합성 판단`, `수정판` → `상황 살펴보기`, `상황에 맞는지 살펴보기`, `고쳐 보기`
- `고정 장면`, `블록`, `검수된`, `끝맺음` 중심의 화면 문구를 `이 상황`, `부분`, `자연스러운 표현`, `문장 끝`으로 정리
- 오답 피드백에 `다른 답을 골라 보세요`를 명시
- 최종 기록에 `다음에 해 볼 일` 카드와 누구·어디·무엇을 떠올리는 3단계 안내 추가
- 전역 `body min-width: 320px`를 제거해 실제 가용 폭에 맞게 화면이 줄어들도록 수정
- `업데이트 내역`에 2026-08-31 개선 기록 추가

## 검증 증거

### 자동 검사

- `npm run lint` 통과
- `npm run typecheck` 통과
- `npm run test:run`: 15 files, 106 tests passed
- `npm run test:a11y`: 2 tests passed, serious/critical 0건
- `npm run check:lines` 통과, 모든 TS·TSX·CSS 파일 500줄 미만
- `npm run build` 통과
- `npm run test:release`: 5 tests passed
- `npm run test:e2e`: 24 tests passed (개선 후 기본 포트 기준 실행)
- 최종 리포트 assertion을 포함한 전체 E2E: 24 tests passed (기존 로컬 서버 5181을 대상으로 한 최종 재실행)
- 최종 리포트 E2E assertion: 다음 학습 안내 영역 visible

기본 포트(4173)로 같은 전체 E2E를 다시 시작할 때는 이미 사용 중인 프로세스로 서버가 열리지 않았습니다. 제품 코드 실패가 아니며, 같은 테스트를 대체 포트의 실행 중인 앱에 연결해 최종 24개 통과를 확인했습니다.

접근성 검사에서 jsdom/axe의 `HTMLCanvasElement.prototype.getContext` 미구현 경고와 의도된 오류 경계 테스트 로그가 발생하지만, 테스트는 통과했고 serious/critical 위반은 0건입니다.

### 실제 브라우저

- 로컬 HVC: [http://127.0.0.1:5181/](http://127.0.0.1:5181/)
- 320px: `viewport=320`, `clientWidth=305`, `scrollWidth=305`, `horizontalOverflow=0`
- 375px: `clientWidth=360`, `scrollWidth=360`, `horizontalOverflow=0`
- 1280px: `clientWidth=1265`, `scrollWidth=1265`, `horizontalOverflow=0`
- 실제 브라우저에서 시작 → 오답 회복 → 정답 진행 → 6개 미션 완료 → 최종 리포트까지 확인
- 최종 리포트의 `말하기 전에 세 가지를 먼저 떠올려 보세요.` 영역 표시 확인
- 캡처: `docs/qa/elementary-ux-320.png`, `docs/qa/elementary-ux-375.png`, `docs/qa/elementary-ux-1280.png`, `docs/qa/elementary-ux-report-1280.png`, `docs/qa/elementary-ux-next-step.png`

## 사람 검토 대기

- 친구 미션의 승인 표현 `독서`가 학년별로 충분히 이해되는지 콘텐츠 승인 담당자가 확인해야 합니다.
- 실제 모바일 기기에서 터치 간격과 인쇄 리포트의 읽기 순서를 교사가 확인해야 합니다.

## 릴리스 상태

별도 릴리스 요청에 따라 `8643a15` 기능 커밋, `3cede5b` UX 증거 커밋, `dec4202` 릴리스 증거 커밋을 `main`에 푸시했습니다. CI와 Pages 배포가 모두 성공했으며, 공개 배포본에서 제목·자산·320px 흐름·전체 학습자 E2E를 다시 확인했습니다.

- CI: [33358319658](https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33358319658)
- GitHub Pages: [33358319665](https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33358319665)
- 공개 주소: [https://wbmaker2.github.io/honorific-context-switchboard/](https://wbmaker2.github.io/honorific-context-switchboard/)
