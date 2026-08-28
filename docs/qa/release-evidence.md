# 출시 증거 기록 (release-evidence)

사용자의 출시 승인(2026-08-28)에 따라 Task 9를 수행한 증거다.

## 배포 정보

| 항목 | 값 |
|---|---|
| 저장소 | https://github.com/WBmaker2/honorific-context-switchboard |
| 브랜치 | `main` |
| 배포 방식 | GitHub Pages — `build_type: workflow` (`.github/workflows/deploy-pages.yml`) |
| 배포 URL | https://wbmaker2.github.io/honorific-context-switchboard/ |
| 배포 실행 | https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33219986795 (completed · success) |
| 배포 커밋 | `75aefec` ci: enable pages workflow deployment (콘텐츠·기능은 `8c4e406`과 동일 빌드) |

비고: 최초 워크플로 실행은 `GITHUB_TOKEN`이 최초 Pages 사이트 생성을 할 수 없어 실패했고, 사용자 토큰으로 `POST /repos/.../pages -f build_type=workflow`로 사이트를 생성한 뒤 동일 실행을 재실행해 성공했다. 이후 push부터는 워크플로가 자동 배포한다.

최종 상태(커밋 `6226861`): CI(테스트 104건+검사 전체)와 Deploy 워크플로 모두 success — https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33220322088 , https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33220322016 . 참고: CI 첫 실행은 38회 axe 검사를 수행하는 접근성 테스트가 러너 기본 5초 한도를 초과해 실패했고, 해당 테스트의 시간 한도를 넉넉히 늘려 해결했다.

## 로컬 검증 (배포 전)

- `npm run verify` 전체 통과: lint · typecheck · 테스트 104건 · test:a11y · check:lines · build · test:release 5건 · test:e2e 24건 — 실패 0건
- `git diff --check` 출력 없음

## 공개 URL 실측 (배포 후, 2026-08-29)

`node scripts/verify-release.mjs` 결과:

```json
{
  "url": "https://wbmaker2.github.io/honorific-context-switchboard/",
  "title": "말높임 상황 조정실",
  "favicon": { "href": "/honorific-context-switchboard/favicon.svg", "status": 200 },
  "firstMissionHeading": "1번 미션 — 수업 중에 선생님께 다시 설명 부탁하기",
  "overflowAt375": 0,
  "consoleErrors": [],
  "failedResponses": []
}
```

- 제목·favicon·HTML 참조 자산 정상, 콘솔 오류 0건, 실패한 리소스 요청 0건
- 375px 화면에서 가로 넘침 0 — 스크린샷: [release-mobile-375.png](release-mobile-375.png)

## 공개 URL 전체 E2E

`E2E_BASE_URL=https://wbmaker2.github.io/honorific-context-switchboard/ npx playwright test` → **24건 전부 통과**(desktop/mobile/reduced-motion × 8). 6개 미션 전체 학습 흐름을 공개 사이트에서 실제로 수행해 확인했다.

## 미완료 후속 단계

- [x] 6개 미션 콘텐츠 승인 — 2026-08-29 프로젝트 소유자 승인. 전 미션 `reviewStatus: approved`, `진지·드시다` 유지 ([docs/content-review.md](../content-review.md))
- [x] 승인 반영 재배포 — 커밋 `0ea86c0` (CI https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33222040177 , Deploy https://github.com/WBmaker2/honorific-context-switchboard/actions/runs/33222040172 , 모두 success). 라이브 번호 `index-Fm0e8WEa.js`에서 승인 업데이트 내역 문구 확인 + `scripts/verify-release.mjs` 재실측 통과
- [ ] HVC 관리자 등록과 정적 갤러리(https://www.vibehong.shop/ ) 동기화 — 공개 앱 확인 뒤 별도 단계로 수행
- [ ] 실제 태블릿 기기 가독성 확인
