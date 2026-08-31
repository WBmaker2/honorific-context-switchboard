# Learner Text Inventory

- Root: `/Volumes/ External Drive 256G/Dev2/codex/honorific-context-switchboard`
- Files scanned: `60`
- Candidates: `790`
- Status: `triage only`; not a grade-level certification or automatic rewrite.

## Candidate strings

| Source | Surface | Text | Role hints | Review signals |
| --- | --- | --- | --- | --- |
| e2e/helpers.ts:11:68 | text | { // GitHub Pages 하위 경로를 위해 상대 경로로 진입한다(계획 §12 Task 8). return page.goto("./"); } export async function startActivity(page: Page): Promise | learner-text-candidate | long-or-dense |
| e2e/helpers.ts:16:63 | text | { await page.getByRole("button", { name: "활동 시작하기" }).click(); await expect(page.getByRole("heading", { level: 1 })).toContainText("1번 미션"); } export async function completeMission( page: Page, index: number, repairOptionIndex = 0, ): Promise | heading, button-or-action | long-or-dense |
| e2e/helpers.ts:17:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:17:43 | text | 활동 시작하기 | button-or-action | repeated-text |
| e2e/helpers.ts:18:32 | text | heading | heading | repeated-text |
| e2e/helpers.ts:18:72 | text | 1번 미션 | heading | repeated-text |
| e2e/helpers.ts:28:17 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:31:17 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:33:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:33:43 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| e2e/helpers.ts:35:17 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:37:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:37:43 | text | 다음 | button-or-action | repeated-text |
| e2e/helpers.ts:40:16 | text | choice.correct, ); if (!correct) throw new Error(`비교 정답 없음: ${mission.id}`); await page.getByRole("button", { name: correct.text }).click(); await page.getByRole("button", { name: "다음" }).click(); for (const { expression, fit } of listFocusExpressions(mission, expressions)) { const group = page.getByRole("group", { name: expression.text }); await group.getByRole("button", { name: fitLabels[fit] }).click(); } await page.getByRole("button", { name: "다음" }).click(); const option = mission.repairOptions[repairOptionIndex]; await page.getByRole("button", { name: option.chosenBlock }).click(); await page.getByRole("button", { name: "수정 표현 확인" }).click(); await page.getByRole("button", { name: "기록 남기기" }).click(); } export async function driveToRepairStep( page: Page, index: number, ): Promise | button-or-action, feedback-or-error | long-or-dense, multiple-actions, technical-or-internal |
| e2e/helpers.ts:42:34 | text | 비교 정답 없음: ${mission.id} | feedback-or-error | repeated-text, technical-or-internal |
| e2e/helpers.ts:43:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:44:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:44:43 | text | 다음 | button-or-action | repeated-text |
| e2e/helpers.ts:48:28 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:50:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:50:43 | text | 다음 | button-or-action | repeated-text |
| e2e/helpers.ts:53:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:54:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:54:43 | text | 수정 표현 확인 | button-or-action | repeated-text |
| e2e/helpers.ts:55:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:55:43 | text | 기록 남기기 | button-or-action | repeated-text |
| e2e/helpers.ts:67:17 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:70:17 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:72:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:72:43 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| e2e/helpers.ts:74:17 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:76:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:76:43 | text | 다음 | button-or-action | repeated-text |
| e2e/helpers.ts:80:34 | text | 비교 정답 없음: ${mission.id} | feedback-or-error | repeated-text, technical-or-internal |
| e2e/helpers.ts:81:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:82:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:82:43 | text | 다음 | button-or-action | repeated-text |
| e2e/helpers.ts:85:28 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:87:25 | text | button | button-or-action | repeated-text |
| e2e/helpers.ts:87:43 | text | 다음 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:5:16 | text | 키보드 전용 조작 | learner-text-candidate | — |
| e2e/keyboard.spec.ts:6:9 | text | Tab과 Enter·Space만으로 비교·판단·수정 블록을 선택한다 | learner-text-candidate | multiple-actions |
| e2e/keyboard.spec.ts:10:34 | text | heading | heading | repeated-text |
| e2e/keyboard.spec.ts:11:8 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| e2e/keyboard.spec.ts:15:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:15:45 | text | 활동 시작하기 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:17:34 | text | heading | heading | repeated-text |
| e2e/keyboard.spec.ts:18:22 | text | honorific-teacher-01 | learner-text-candidate | — |
| e2e/keyboard.spec.ts:22:42 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:22:60 | text | 선생님 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:27:41 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:27:59 | text | 교실 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:32:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:32:45 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:32:66 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:35:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:35:45 | text | 부탁하기 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:35:61 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:36:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:36:45 | text | 다음 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:36:59 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:40:19 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:40:37 | text | 문장 끝이 주는 느낌이 달라요. | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:42:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:42:45 | text | 다음 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:42:59 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:46:14 | text | 선생님, 다시 설명해요. | learner-text-candidate | repeated-text |
| e2e/keyboard.spec.ts:49:19 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:49:37 | text | 뜻은 통하지만, 이 상황에서는 어색해요 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:52:31 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:53:16 | text | 뜻은 통하지만, 이 상황에서는 어색해요 | learner-text-candidate | repeated-text |
| e2e/keyboard.spec.ts:57:60 | text | 다시 설명해. | learner-text-candidate | repeated-text |
| e2e/keyboard.spec.ts:59:19 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:59:37 | text | 뜻이 달라져요 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:62:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:62:45 | text | 다음 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:62:59 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:66:19 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:66:37 | text | 설명해 주실 수 있나요? | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:68:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:68:45 | text | 수정 표현 확인 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:68:65 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:71:23 | text | 선생님, 다시 설명해 주실 수 있나요? | learner-text-candidate | repeated-text |
| e2e/keyboard.spec.ts:73:27 | text | button | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:73:45 | text | 기록 남기기 | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:73:63 | text | Enter | button-or-action | repeated-text |
| e2e/keyboard.spec.ts:75:34 | text | heading | heading | repeated-text |
| e2e/keyboard.spec.ts:76:8 | text | 2번 미션 | learner-text-candidate | repeated-text |
| e2e/learner-flow.spec.ts:13:16 | text | 학습자 흐름 | learner-text-candidate | — |
| e2e/learner-flow.spec.ts:14:9 | text | 교사 부탁 미션을 두 유효 표현으로 각각 완료한다 | learner-text-candidate | abstract-or-formal |
| e2e/learner-flow.spec.ts:19:36 | text | heading | heading | repeated-text |
| e2e/learner-flow.spec.ts:20:10 | text | 2번 미션 | learner-text-candidate | repeated-text |
| e2e/learner-flow.spec.ts:25:9 | text | 친구 상황에서 지나치게 공식적인 표현을 어색함으로 분류한다 | learner-text-candidate | — |
| e2e/learner-flow.spec.ts:34:19 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:34:37 | text | 친한 친구 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:37:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:37:45 | text | 운동장 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:38:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:38:45 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:40:19 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:42:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:42:45 | text | 다음 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:46:36 | text | 비교 정답 없음 | feedback-or-error | repeated-text |
| e2e/learner-flow.spec.ts:47:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:48:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:48:45 | text | 다음 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:53:36 | text | friend-awkward 없음 | feedback-or-error | — |
| e2e/learner-flow.spec.ts:56:19 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:56:37 | text | 뜻은 통하지만, 이 상황에서는 어색해요 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:58:60 | text | 좋아요! | learner-text-candidate | repeated-text |
| e2e/learner-flow.spec.ts:61:9 | text | 학교 방송에서 친근한 표현을 공적 안내 표현으로 수정한다 | instruction | — |
| e2e/learner-flow.spec.ts:68:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:68:45 | text | 이동해 주세요. | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:72:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:72:45 | text | 수정 표현 확인 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:73:27 | text | button | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:73:45 | text | 기록 남기기 | button-or-action | repeated-text |
| e2e/learner-flow.spec.ts:74:34 | text | heading | heading | repeated-text |
| e2e/learner-flow.spec.ts:75:8 | text | 5번 미션 | learner-text-candidate | — |
| e2e/learner-flow.spec.ts:79:9 | text | 6개 미션 뒤 보고서가 사람을 예절 점수로 평가하지 않는다 | learner-text-candidate | — |
| e2e/learner-flow.spec.ts:88:34 | text | heading | heading | repeated-text |
| e2e/learner-flow.spec.ts:89:8 | text | 나의 대화 기록 | learner-text-candidate | repeated-text |
| e2e/learner-flow.spec.ts:91:34 | text | 처음 판단 | learner-text-candidate | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:14:16 | text | 작은 화면과 글자 확대 | learner-text-candidate | — |
| e2e/mobile-reduced-motion.spec.ts:15:9 | text | 320px에서 주요 행동이 보이고 가로 넘침이 없다 | learner-text-candidate | — |
| e2e/mobile-reduced-motion.spec.ts:19:23 | text | button | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:19:41 | text | 활동 시작하기 | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:23:27 | text | button | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:23:45 | text | 활동 시작하기 | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:25:23 | text | button | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:25:41 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:30:9 | text | 200% 글자 확대에서도 한국어 문장이 가로로 잘리지 않는다 | learner-text-candidate | — |
| e2e/mobile-reduced-motion.spec.ts:36:27 | text | button | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:36:45 | text | 활동 시작하기 | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:38:23 | text | heading | heading | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:39:22 | text | 1번 미션 | learner-text-candidate | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:44:16 | text | 축소 모션 | learner-text-candidate | — |
| e2e/mobile-reduced-motion.spec.ts:45:9 | text | 말풍선 전환과 gi-pulse 애니메이션이 제거된다 | learner-text-candidate | — |
| e2e/mobile-reduced-motion.spec.ts:47:27 | text | button | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:47:45 | text | 활동 시작하기 | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:48:41 | text | button | button-or-action | repeated-text |
| e2e/mobile-reduced-motion.spec.ts:48:59 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| index.html:9:16 | text | 누구에게, 어디에서, 왜 말하는지 생각하고 상황에 어울리는 높임 표현을 비교해 고쳐 보는 초등 국어 학습 활동 | learner-text-candidate | long-or-dense |
| index.html:11:12 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| scripts/check-file-lines.mjs:33:18 | text | 파일 줄 수 한도(${LINE_LIMIT}줄 미만) 위반: | feedback-or-error | — |
| scripts/check-file-lines.mjs:35:20 | text | - ${offender.file}: ${offender.lineCount}줄 | feedback-or-error | — |
| scripts/check-file-lines.mjs:40:14 | text | 모든 TS·TSX·CSS 파일이 ${LINE_LIMIT}줄 미만입니다. | learner-text-candidate | technical-or-internal |
| scripts/verify-release.mjs:18:27 | text | error | feedback-or-error | — |
| scripts/verify-release.mjs:20:10 | text | pageerror | feedback-or-error | — |
| scripts/verify-release.mjs:21:23 | text | pageerror: ${error.message} | feedback-or-error | — |
| scripts/verify-release.mjs:37:23 | text | button | button-or-action | repeated-text |
| scripts/verify-release.mjs:37:41 | text | 활동 시작하기 | button-or-action | repeated-text |
| scripts/verify-release.mjs:38:39 | text | heading | heading | repeated-text |
| scripts/verify-release.mjs:40:8 | text | document.documentElement.scrollWidth - document.documentElement.clientWidth, ); await page.screenshot({ path: "docs/qa/release-mobile-375.png", fullPage: false, }); const result = { url, title, favicon: { href: faviconHref, status: faviconStatus }, firstMissionHeading: heading, overflowAt375: overflow375, consoleErrors, failedResponses, }; console.log(JSON.stringify(result, null, 2)); await browser.close(); const ok = title.includes("말높임 상황 조정실") && faviconStatus === 200 && heading?.includes("1번 미션") && overflow375 | heading, feedback-or-error | long-or-dense, technical-or-internal |
| scripts/verify-release.mjs:62:19 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| scripts/verify-release.mjs:64:22 | text | 1번 미션 | heading | repeated-text |
| scripts/verify-release.mjs:69:18 | text | 출시 실측 실패 | feedback-or-error | — |
| scripts/verify-release.mjs:72:14 | text | 출시 실측 통과 | learner-text-candidate | — |
| src/accessibility/AccessibilityToolbar.test.tsx:6:11 | text | 움직임 줄이기 스위치 | learner-text-candidate | — |
| src/accessibility/AccessibilityToolbar.test.tsx:7:7 | text | 체크하면 문서 루트에 force-reduced-motion 클래스를 넣는다 | learner-text-candidate | — |
| src/accessibility/AccessibilityToolbar.test.tsx:11:60 | text | 움직임 줄이기 | learner-text-candidate | repeated-text |
| src/accessibility/AccessibilityToolbar.tsx:17:17 | text | { document.documentElement.classList.remove("force-reduced-motion"); }; }, [reduceMotion]); return ( | learner-text-candidate | long-or-dense |
| src/accessibility/AccessibilityToolbar.tsx:28:9 | text | 움직임 줄이기 | learner-text-candidate | repeated-text |
| src/app/App.test.tsx:7:11 | text | 앱 셸 | learner-text-candidate | — |
| src/app/App.test.tsx:8:7 | text | 건너뛰기 링크가 학습 본문으로 이동할 수 있다 | learner-text-candidate | — |
| src/app/App.test.tsx:12:41 | text | 본문으로 건너뛰기 | learner-text-candidate | repeated-text |
| src/app/App.test.tsx:17:7 | text | 시작하면 첫 미션 제목으로 초점이 이동한다 | learner-text-candidate | — |
| src/app/App.test.tsx:21:40 | text | button | button-or-action | repeated-text |
| src/app/App.test.tsx:21:58 | text | 활동 시작하기 | button-or-action | repeated-text |
| src/app/App.test.tsx:23:39 | text | heading | heading | repeated-text |
| src/app/App.test.tsx:25:8 | text | 1번 미션 — 수업 중에 선생님께 다시 설명 부탁하기 | learner-text-candidate | — |
| src/app/App.test.tsx:30:7 | text | 입구에서 새로고침 안내와 업데이트 내역을 제공한다 | instruction | — |
| src/app/App.test.tsx:36:40 | text | button | button-or-action | repeated-text |
| src/app/App.test.tsx:36:58 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/app/App.test.tsx:37:56 | text | 업데이트 내역 | learner-text-candidate | repeated-text |
| src/app/App.test.tsx:39:39 | text | 구현 계획 확정 | learner-text-candidate | repeated-text |
| src/app/App.test.tsx:42:7 | text | 학습 중 다시 하기는 확인 대화상자를 거쳐 입구로 돌아간다 | learner-text-candidate | — |
| src/app/App.test.tsx:46:40 | text | button | button-or-action | repeated-text |
| src/app/App.test.tsx:46:58 | text | 활동 시작하기 | button-or-action | repeated-text |
| src/app/App.test.tsx:47:40 | text | button | button-or-action | repeated-text |
| src/app/App.test.tsx:47:58 | text | 처음부터 다시 하기 | button-or-action | repeated-text |
| src/app/App.test.tsx:49:56 | text | 처음부터 다시 할까요? | learner-text-candidate | repeated-text |
| src/app/App.test.tsx:51:33 | text | button | button-or-action | repeated-text |
| src/app/App.test.tsx:51:51 | text | 다시 할게요 | button-or-action | repeated-text |
| src/app/App.test.tsx:54:30 | text | heading | heading | repeated-text |
| src/app/App.test.tsx:55:8 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| src/app/App.test.tsx:59:7 | text | 오류가 나면 어린이용 안내만 보여 준다 | feedback-or-error, instruction | — |
| src/app/App.test.tsx:59:36 | text | { function Boom(): never { throw new Error("raw stack"); } render( | feedback-or-error, instruction | long-or-dense |
| src/app/App.test.tsx:61:24 | text | raw stack | feedback-or-error | — |
| src/app/App.test.tsx:68:30 | text | 활동을 다시 불러오지 못했어요. | learner-text-candidate | repeated-text, shaming-tone |
| src/app/App.test.tsx:70:25 | text | button | button-or-action | repeated-text |
| src/app/App.test.tsx:70:43 | text | 처음부터 다시 하기 | button-or-action | repeated-text |
| src/app/App.tsx:15:33 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| src/app/App.tsx:16:34 | text | 나의 대화 기록 | learner-text-candidate | repeated-text |
| src/app/App.tsx:18:11 | text | ${missionIndex + 1}번 미션 — ${missionTitles[mission.id]} | learner-text-candidate | long-or-dense, missing-term-explanation, technical-or-internal |
| src/app/App.tsx:22:33 | text | 상황을 읽고 표현을 골라요 | learner-text-candidate | — |
| src/app/App.tsx:23:34 | text | 배운 것을 다시 살펴봐요 | learner-text-candidate | — |
| src/app/App.tsx:24:11 | text | 한 번에 하나씩 생각해요 | learner-text-candidate | — |
| src/app/App.tsx:28:33 | text | 여섯 미션 · 저장하지 않음 | learner-text-candidate | — |
| src/app/App.tsx:29:34 | text | 나의 학습 기록 | learner-text-candidate | — |
| src/app/App.tsx:30:11 | text | 학습 진행 중 | learner-text-candidate | — |
| src/app/App.tsx:42:18 | text | { const heading = mainHeadingRef.current; if (!heading) return; heading.focus(); heading.scrollIntoView?.({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth", }); }, [state.step, state.missionIndex]); return ( | heading, feedback-or-error | long-or-dense, technical-or-internal |
| src/app/App.tsx:55:55 | text | 본문으로 건너뛰기 | learner-text-candidate | repeated-text |
| src/app/App.tsx:62:50 | text | 말하기를 함께 배우는 시간 | learner-text-candidate | — |
| src/app/App.tsx:63:48 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| src/app/App.tsx:68:36 | text | {state.step !== "INTRO" && ( | button-or-action | technical-or-internal |
| src/app/App.tsx:74:16 | text | 처음부터 다시 하기 | button-or-action | repeated-text |
| src/app/App.tsx:84:78 | text | {headingText(state.step, state.missionIndex)} | heading | technical-or-internal |
| src/app/App.tsx:102:20 | title | 처음부터 다시 할까요? | title | repeated-text |
| src/app/App.tsx:105:16 | text | 지금까지 기록을 모두 지우고 첫 화면으로 돌아가요. | learner-text-candidate | — |
| src/app/App.tsx:114:16 | text | 다시 할게요 | button-or-action | repeated-text |
| src/app/App.tsx:121:16 | text | 계속할게요 | button-or-action | — |
| src/app/ErrorBoundary.tsx:2:44 | text | react | feedback-or-error | repeated-text |
| src/app/ErrorBoundary.tsx:15:2 | text | { override state: ErrorBoundaryState = { hasError: false }; static getDerivedStateFromError(): ErrorBoundaryState { return { hasError: true }; } override componentDidCatch(error: Error, errorInfo: ErrorInfo) { // 기술 정보는 화면에 노출하지 않는다(계획 §11). console.error("활동 렌더링 오류", error.message, errorInfo.componentStack); } override render() { if (this.state.hasError) { return ( | feedback-or-error | long-or-dense, technical-or-internal |
| src/app/ErrorBoundary.tsx:24:20 | text | 활동 렌더링 오류 | feedback-or-error | — |
| src/app/ErrorBoundary.tsx:31:14 | text | 활동을 다시 불러오지 못했어요. | learner-text-candidate | repeated-text, shaming-tone |
| src/app/ErrorBoundary.tsx:36:12 | text | 처음부터 다시 하기 | button-or-action | repeated-text |
| src/app/sessionReducer.test.ts:37:16 | text | choice.correct, ); if (!correctCompare) throw new Error("비교 정답 없음"); state = sessionReducer(state, { type: "SET_COMPARE", missionIndex, choiceId: correctCompare.id }); if (upto === "COMPARE") return state; state = sessionReducer(state, { type: "NEXT" }); for (const { expression, fit } of listFocusExpressions(mission, expressions)) { state = sessionReducer(state, { type: "SET_FIT", missionIndex, expressionId: expression.id, fit, }); } if (upto === "FIT") return state; state = sessionReducer(state, { type: "NEXT" }); state = sessionReducer(state, { type: "SET_REPAIR", missionIndex, optionId: mission.repairOptions[0].id }); if (upto === "REPAIR") return state; state = sessionReducer(state, { type: "NEXT" }); state = sessionReducer(state, { type: "ACK_ALTERNATIVES", missionIndex }); return state; } function progressedToStep(step: DriveStep, missionIndex = 0): SessionState { let state = startedState(); for (let index = 0; index | feedback-or-error | long-or-dense, technical-or-internal |
| src/app/sessionReducer.test.ts:39:41 | text | 비교 정답 없음 | feedback-or-error | repeated-text |
| src/app/sessionReducer.test.ts:77:11 | text | 세션 전이 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:78:7 | text | 입구에서 시작하면 첫 미션 상황판으로 간다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:84:7 | text | 필수 응답이 없으면 다음 단계로 가지 않는다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:91:7 | text | 여섯 미션을 모두 마치면 보고서로 가고 완료로 잠긴다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:98:11 | text | 응답 기록 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:99:7 | text | 첫 목적 선택과 최종 선택을 따로 기록한다 | learner-text-candidate | multiple-actions |
| src/app/sessionReducer.test.ts:111:7 | text | 목적이 맞아야 다음 단계로 진행한다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:122:11 | text | 전이 잠금 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:123:7 | text | 다른 미션의 오래된 응답은 상태를 바꾸지 않는다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:133:7 | text | 완료 뒤에는 응답을 바꿀 수 없다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:143:7 | text | 알 수 없는 action은 상태를 바꾸지 않는다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:152:11 | text | 뒤로 가기와 다시 하기 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:153:7 | text | back은 직전 단계로 가면서 응답을 보존한다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:161:7 | text | 첫 미션 상황판에서 back하면 입구로 돌아간다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:167:7 | text | restartConfirmed는 응답을 완전히 비운 새 상태를 만든다 | learner-text-candidate | — |
| src/app/sessionReducer.test.ts:179:7 | text | 단계별 요구가 채워졌는지 순수하게 계산한다 | learner-text-candidate | — |
| src/app/sessionReducer.ts:115:32 | text | , ): SessionState { const record = state.responses[missionId]; return { ...state, revision: state.revision + 1, responses: { ...state.responses, [missionId]: { ...record, ...patch }, }, }; } /** 응답 변경 action의 공통 가드: 현재 미션·현재 단계·미완료 세션만 허용한다. */ function rejectInvalidResponse( state: SessionState, missionIndex: number, expectedStep: SessionStep, ): boolean { if (state.finished) return true; if (missionIndex !== state.missionIndex) return true; if (state.step !== expectedStep) return true; return false; } export function sessionReducer(state: SessionState, action: SessionAction): SessionState { switch (action.type) { case "START": { if (state.step !== "INTRO") return state; return { ...state, step: "CONTEXT", revision: state.revision + 1 }; } case "SET_RELATION": { if (rejectInvalidResponse(state, action.missionIndex, "CONTEXT")) return state; const mission = missions[action.missionIndex]; return patchRecord(state, mission.id, { relationChoice: action.relation }); } case "SET_SETTING": { if (rejectInvalidResponse(state, action.missionIndex, "CONTEXT")) return state; const mission = missions[action.missionIndex]; return patchRecord(state, mission.id, { settingChoice: action.setting }); } case "SET_GOAL": { if (rejectInvalidResponse(state, action.missionIndex, "GOAL")) return state; const mission = missions[action.missionIndex]; const record = state.responses[mission.id]; return patchRecord(state, mission.id, { goalChoice: action.goal, firstGoalChoice: record.firstGoalChoice ?? action.goal, }); } case "SET_COMPARE": { if (rejectInvalidResponse(state, action.missionIndex, "COMPARE")) return state; const mission = missions[action.missionIndex]; const record = state.responses[mission.id]; return patchRecord(state, mission.id, { compareChoice: action.choiceId, firstCompareChoice: record.firstCompareChoice ?? action.choiceId, }); } case "SET_FIT": { if (rejectInvalidResponse(state, action.missionIndex, "FIT")) return state; const mission = missions[action.missionIndex]; const record = state.responses[mission.id]; return patchRecord(state, mission.id, { fitChoices: { ...record.fitChoices, [action.expressionId]: action.fit }, firstFitChoices: record.firstFitChoices[action.expressionId] ? record.firstFitChoices : { ...record.firstFitChoices, [action.expressionId]: action.fit }, }); } case "SET_REPAIR": { if (rejectInvalidResponse(state, action.missionIndex, "REPAIR")) return state; const mission = missions[action.missionIndex]; const result = evaluateRepair(mission, expressions, action.optionId); if (!result.accepted \|\| !result.resultExpressionId) return state; return patchRecord(state, mission.id, { repairOptionId: action.optionId, repairResultExpressionId: result.resultExpressionId, }); } case "ACK_ALTERNATIVES": { if (rejectInvalidResponse(state, action.missionIndex, "ALTERNATIVES")) return state; const mission = missions[action.missionIndex]; return patchRecord(state, mission.id, { alternativesAcknowledged: true }); } case "NEXT": { if (state.finished \|\| state.step === "INTRO" \|\| state.step === "REPORT") { return state; } const mission = missions[state.missionIndex]; if (!canAdvance(state, mission)) return state; const stepIndex = stepIndexOf(state.step); if (stepIndex | learner-text-candidate | long-or-dense, technical-or-internal |
| src/components/ActionButton.tsx:1:55 | text | react | learner-text-candidate | repeated-text |
| src/components/ActionButton.tsx:3:76 | text | { readonly variant?: "primary" \| "secondary" \| "ghost"; /** 계획 §10: gi-pulse는 필수 다음 행동 두 개에만 사용한다. */ readonly essential?: boolean; readonly children: ReactNode; } export function ActionButton({ variant = "secondary", essential = false, className, children, ...rest }: ActionButtonProps) { const classes = [ "action-button", `action-button--${variant}`, essential ? "gi-pulse" : "", className ?? "", ] .filter(Boolean) .join(" "); return ( | button-or-action | long-or-dense, technical-or-internal |
| src/components/ActionButton.tsx:18:6 | text | action-button | button-or-action | — |
| src/components/ActionButton.tsx:19:6 | text | action-button--${variant} | button-or-action | missing-term-explanation, technical-or-internal |
| src/components/ModalDialog.tsx:6:26 | text | void; readonly children: ReactNode; } const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'; export function ModalDialog({ title, onClose, children }: ModalDialogProps) { const titleId = useId(); const closeButtonRef = useRef | button-or-action, input | long-or-dense, technical-or-internal |
| src/components/ModalDialog.tsx:11:4 | text | button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]) | button-or-action, input | long-or-dense |
| src/components/ModalDialog.tsx:15:51 | text | (null); const dialogRef = useRef | learner-text-candidate | technical-or-internal |
| src/components/ModalDialog.tsx:73:12 | text | 닫기 | button-or-action | repeated-text |
| src/components/ProgressSteps.test.tsx:7:11 | text | 미션 진행 표시 | learner-text-candidate | — |
| src/components/ProgressSteps.test.tsx:8:7 | text | 현재 미션과 현재 단계의 의미를 함께 보여 준다 | learner-text-candidate | — |
| src/components/ProgressSteps.test.tsx:11:30 | text | 미션 1 / 6 | learner-text-candidate | — |
| src/components/ProgressSteps.test.tsx:12:30 | text | 현재 단계 · 상황판 | learner-text-candidate | — |
| src/components/ProgressSteps.test.tsx:15:16 | text | 1번 미션: ${missionTitles[missions[0].id]} · 현재 미션 | learner-text-candidate | technical-or-internal |
| src/components/ProgressSteps.tsx:12:43 | aria-label | 전체 미션 진행 | aria-label | — |
| src/components/ProgressSteps.tsx:14:40 | text | 미션 {missionIndex + 1} / {missions.length} | learner-text-candidate | — |
| src/components/ProgressSteps.tsx:17:39 | text | 현재 단계 · {stepLabels[step] ?? ""} | learner-text-candidate | — |
| src/components/ProgressSteps.tsx:19:54 | aria-label | 미션 진행 | aria-label | — |
| src/components/ProgressSteps.tsx:29:20 | text | 현재 미션 | learner-text-candidate | — |
| src/components/ProgressSteps.tsx:31:22 | text | 완료한 미션 | learner-text-candidate | — |
| src/components/ProgressSteps.tsx:32:22 | text | 다음 미션 | learner-text-candidate | — |
| src/components/ProgressSteps.tsx:36:67 | text | {index + 1} | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryButton.tsx:13:8 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/components/UpdateHistoryButton.tsx:15:16 | text | {open && | button-or-action | — |
| src/components/UpdateHistoryDialog.test.tsx:6:11 | text | 업데이트 내역 대화상자 | learner-text-candidate | — |
| src/components/UpdateHistoryDialog.test.tsx:7:7 | text | Escape로 닫으면 호출 버튼으로 초점이 돌아간다 | learner-text-candidate | — |
| src/components/UpdateHistoryDialog.test.tsx:7:49 | text | { const user = userEvent.setup(); render( | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:11:39 | text | button | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:11:57 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:13:48 | text | 업데이트 내역 | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:20:7 | text | 닫기 버튼으로도 닫고 초점을 복원한다 | learner-text-candidate | — |
| src/components/UpdateHistoryDialog.test.tsx:20:41 | text | { const user = userEvent.setup(); render( | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:24:39 | text | button | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:24:57 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:27:56 | text | 업데이트 내역 | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:28:48 | text | button | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:28:66 | text | 닫기 | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:33:7 | text | 최신 항목이 맨 앞에 오고 첫 항목(구현 계획 확정)이 포함된다 | learner-text-candidate | — |
| src/components/UpdateHistoryDialog.test.tsx:33:56 | text | { const user = userEvent.setup(); render( | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:37:40 | text | button | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:37:58 | text | 업데이트 내역 | button-or-action | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:38:56 | text | 업데이트 내역 | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.test.tsx:42:56 | text | 구현 계획 확정 | learner-text-candidate | repeated-text |
| src/components/UpdateHistoryDialog.tsx:4:75 | text | void }) { return ( | learner-text-candidate | technical-or-internal |
| src/components/UpdateHistoryDialog.tsx:6:25 | title | 업데이트 내역 | title | repeated-text |
| src/components/UpdateHistoryDialog.tsx:7:10 | text | 이 학습 활동이 바뀐 기록이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:6:33 | text | 말하는 상대가 선생님임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:7:32 | text | 말하는 상대가 친한 친구임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:8:40 | text | 말하는 상대가 이웃 어른임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:9:41 | text | 말을 듣는 사람이 여러 학생임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:10:38 | text | 말하는 상대가 가족 어른임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:11:36 | text | 말하는 상대가 같은 모둠 친구임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:14:34 | text | 말하는 자리가 교실임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:15:35 | text | 말하는 자리가 운동장임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:16:37 | text | 말하는 자리가 동네 길임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:17:41 | text | 말을 전하는 자리가 학교 방송임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:18:29 | text | 말하는 자리가 집임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:19:35 | text | 말하는 자리가 모둠 활동 시간임을 확인했어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:22:29 | text | 이 장면의 목적은 부탁하기예요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:23:29 | text | 이 장면의 목적은 제안하기예요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:24:25 | text | 이 장면의 목적은 물어보기예요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:25:30 | text | 이 장면의 목적은 알리기예요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:26:27 | text | 말하기 목적을 다시 생각해 볼까요? | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:30:6 | text | 관계와 장소, 말하기 목적에 어울리는 표현이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:32:6 | text | 뜻은 통하지만 이 상황의 말투와는 어울리지 않아요. 사람의 예절 문제가 아니라 상황과 말투가 안 맞는 거예요. | learner-text-candidate | long-or-dense |
| src/content/evidenceCatalog.ts:34:6 | text | 부탁이나 안내가 명령 따위 다른 뜻으로 바뀌었어요. | instruction | — |
| src/content/evidenceCatalog.ts:36:6 | text | 이 표현은 이 상황에 대해 아직 판단하지 않아요. 검수된 표현만 살펴봐요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:37:30 | text | 두 문장을 다시 나란히 읽어 볼까요? | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:38:29 | text | 이 상황의 정보를 다시 확인하고 골라 볼까요? | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:42:6 | text | 고른 블록을 바꿔 검수된 자연스러운 표현을 만들었어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:43:29 | text | 바꿀 블록을 다시 골라 볼까요? | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:46:42 | text | 끝맺음『해 주세요』가 부탁을 공손하게 만들어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:48:6 | text | 끝맺음『~주실 수 있나요?』가 정중한 질문을 만들어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:50:6 | text | 끝맺음『~해요』는 설명하는 말투라 부탁 느낌이 약해요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:51:35 | text | 끝맺음『~해』는 명령처럼 들려요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:52:42 | text | 끝맺음『~자』는 친한 사이의 제안이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:53:41 | text | 끝맺음『~볼래?』는 친한 사이의 권하는 물음이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:55:6 | text | 끝맺음『~예요?』는 친한 사이의 편한 물음이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:57:6 | text | 끝맺음『~하시겠습니까?』는 아주 격식 있는 공식 질문이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:59:6 | text | 끝맺음『~해 주세요』가 여러 사람을 향한 공손한 안내를 만들어요. | instruction | — |
| src/content/evidenceCatalog.ts:61:6 | text | 끝맺음『~바랍니다』가 공식 안내의 격식을 만들어요. | instruction | — |
| src/content/evidenceCatalog.ts:63:6 | text | 끝맺음『갈까요?』는 함께 있는 친구에게 쓰는 말투예요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:65:6 | text | 끝맺음『~하셨어요?』는 어른께 쓰는 높임 물음이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:67:6 | text | 끝맺음『~줄래?』『~될까?』는 친한 사이의 다정한 부탁이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:69:6 | text | 끝맺음『가지 마세요』는 하지 말라는 금지 말이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:71:6 | text | 낱말『식사하다·진지·드시다』는 어른께 쓰는 높임 낱말이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:73:6 | text | 낱말『밥·먹다』는 아주 친한 사이에 쓰는 평 낱말이에요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:75:6 | text | 낱말『학생 여러분』은 여러 사람을 함께 부를 때 써요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:76:34 | text | 낱말『죄송하지만』이 부탁을 부드럽게 시작해요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:77:36 | text | 낱말『여쭤보다』가 물음을 더 공손하게 만들어요. | learner-text-candidate | — |
| src/content/evidenceCatalog.ts:78:41 | text | 낱말『우리』는 친한 사이의 함께함을 나타내요. | learner-text-candidate | — |
| src/content/labels.ts:4:64 | text | = { teacher: "선생님", friend: "친한 친구", "neighbor-adult": "이웃 어른", "public-audience": "학교 방송을 듣는 학생 여러분", "family-adult": "가족 어른", "peer-group": "같은 모둠 친구", }; export const settingLabels: Readonly | learner-text-candidate | long-or-dense |
| src/content/labels.ts:5:13 | text | 선생님 | learner-text-candidate | repeated-text |
| src/content/labels.ts:6:12 | text | 친한 친구 | learner-text-candidate | repeated-text |
| src/content/labels.ts:7:22 | text | 이웃 어른 | learner-text-candidate | — |
| src/content/labels.ts:8:23 | text | 학교 방송을 듣는 학생 여러분 | learner-text-candidate | — |
| src/content/labels.ts:9:20 | text | 가족 어른 | learner-text-candidate | — |
| src/content/labels.ts:10:18 | text | 같은 모둠 친구 | learner-text-candidate | — |
| src/content/labels.ts:13:62 | text | = { classroom: "교실", playground: "운동장", neighborhood: "동네 길", "school-broadcast": "학교 방송", home: "집", "group-work": "모둠 활동 시간", }; export const goalLabels: Readonly | learner-text-candidate | long-or-dense |
| src/content/labels.ts:14:15 | text | 교실 | learner-text-candidate | repeated-text |
| src/content/labels.ts:15:16 | text | 운동장 | learner-text-candidate | repeated-text |
| src/content/labels.ts:16:18 | text | 동네 길 | learner-text-candidate | — |
| src/content/labels.ts:17:24 | text | 학교 방송 | learner-text-candidate | — |
| src/content/labels.ts:18:10 | text | 집 | learner-text-candidate | — |
| src/content/labels.ts:19:18 | text | 모둠 활동 시간 | learner-text-candidate | — |
| src/content/labels.ts:22:62 | text | = { request: "부탁하기", suggest: "제안하기", ask: "물어보기", announce: "알리기", }; export const goalDescriptions: Readonly | learner-text-candidate | long-or-dense |
| src/content/labels.ts:23:13 | text | 부탁하기 | learner-text-candidate | repeated-text |
| src/content/labels.ts:24:13 | text | 제안하기 | learner-text-candidate | — |
| src/content/labels.ts:25:9 | text | 물어보기 | learner-text-candidate | — |
| src/content/labels.ts:26:14 | text | 알리기 | learner-text-candidate | — |
| src/content/labels.ts:29:68 | text | = { request: "상대가 해 주었으면 하는 마음을 전해요.", suggest: "같이 해 보자고 권해요.", ask: "궁금한 것을 물어요.", announce: "여러 사람에게 꼭 필요한 말을 전해요.", }; export const fitLabels: Readonly | learner-text-candidate | long-or-dense |
| src/content/labels.ts:30:13 | text | 상대가 해 주었으면 하는 마음을 전해요. | learner-text-candidate | — |
| src/content/labels.ts:31:13 | text | 같이 해 보자고 권해요. | learner-text-candidate | — |
| src/content/labels.ts:32:9 | text | 궁금한 것을 물어요. | learner-text-candidate | — |
| src/content/labels.ts:33:14 | text | 여러 사람에게 꼭 필요한 말을 전해요. | learner-text-candidate | — |
| src/content/labels.ts:36:54 | text | = { appropriate: "이 상황에 잘 맞아요", "possible-but-awkward": "뜻은 통하지만, 이 상황에서는 어색해요", "role-mismatch": "뜻이 달라져요", }; export const fitHelps: Readonly | hint | long-or-dense |
| src/content/labels.ts:37:17 | text | 이 상황에 잘 맞아요 | learner-text-candidate | — |
| src/content/labels.ts:38:28 | text | 뜻은 통하지만, 이 상황에서는 어색해요 | learner-text-candidate | repeated-text |
| src/content/labels.ts:39:21 | text | 뜻이 달라져요 | learner-text-candidate | repeated-text |
| src/content/labels.ts:42:53 | text | = { appropriate: "관계와 장소, 말하기 목적에 어울려요.", "possible-but-awkward": "말하는 사람의 예절 문제가 아니라, 이 고정 장면에서의 말투가 어울리지 않는 거예요.", "role-mismatch": "부탁이나 안내가 명령 같은 다른 뜻으로 바뀌었어요.", }; export const missionTitles: Readonly | hint, instruction | long-or-dense |
| src/content/labels.ts:43:17 | text | 관계와 장소, 말하기 목적에 어울려요. | learner-text-candidate | — |
| src/content/labels.ts:45:6 | text | 말하는 사람의 예절 문제가 아니라, 이 고정 장면에서의 말투가 어울리지 않는 거예요. | learner-text-candidate | — |
| src/content/labels.ts:46:21 | text | 부탁이나 안내가 명령 같은 다른 뜻으로 바뀌었어요. | instruction | — |
| src/content/labels.ts:49:61 | text | = { "honorific-teacher-01": "수업 중에 선생님께 다시 설명 부탁하기", "honorific-friend-02": "운동장에서 친구에게 같이 책 읽자고 제안하기", "honorific-neighbor-03": "동네에서 이웃 어른께 길 묻기", "honorific-announcement-04": "학교 방송으로 복도 이동 안내하기", "honorific-grandparent-05": "집에서 가족 어른께 식사 여쭤보기", "honorific-team-06": "모둠 활동에서 자료 정리 부탁하기", }; export const stepLabels: Readonly | instruction | long-or-dense |
| src/content/labels.ts:50:28 | text | 수업 중에 선생님께 다시 설명 부탁하기 | learner-text-candidate | repeated-text |
| src/content/labels.ts:51:27 | text | 운동장에서 친구에게 같이 책 읽자고 제안하기 | learner-text-candidate | — |
| src/content/labels.ts:52:29 | text | 동네에서 이웃 어른께 길 묻기 | learner-text-candidate | — |
| src/content/labels.ts:53:33 | text | 학교 방송으로 복도 이동 안내하기 | instruction | repeated-text |
| src/content/labels.ts:54:32 | text | 집에서 가족 어른께 식사 여쭤보기 | learner-text-candidate | — |
| src/content/labels.ts:55:25 | text | 모둠 활동에서 자료 정리 부탁하기 | learner-text-candidate | repeated-text |
| src/content/labels.ts:59:13 | text | 상황판 | learner-text-candidate | — |
| src/content/labels.ts:60:10 | text | 말하기 목적 | learner-text-candidate | — |
| src/content/labels.ts:61:13 | text | 표현 비교 | learner-text-candidate | — |
| src/content/labels.ts:62:9 | text | 적합성 판단 | learner-text-candidate | — |
| src/content/labels.ts:63:12 | text | 수정판 | learner-text-candidate | — |
| src/content/labels.ts:64:18 | text | 다른 표현 | learner-text-candidate | — |
| src/content/missions.test.ts:14:11 | text | 고정 미션 콘텐츠 | learner-text-candidate | — |
| src/content/missions.test.ts:15:7 | text | 정확히 6개 미션을 계획된 ID 순서로 제공한다 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/content/missions.test.ts:22:7 | text | 미션 ID가 유일하다 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/content/missions.test.ts:27:7 | text | 모든 표현 참조가 레지스트리에 존재한다 | learner-text-candidate | — |
| src/content/missions.test.ts:30:44 | text | ${mission.id}의 ${expressionId} | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/content/missions.test.ts:35:7 | text | 모든 미션에 검수된 복수 정답이 2개 이상 있다 | feedback-or-error | — |
| src/content/missions.test.ts:39:10 | text | ${mission.id} 복수 정답 수 | feedback-or-error | missing-term-explanation, technical-or-internal |
| src/content/missions.test.ts:47:7 | text | 모든 미션에 possible-but-awkward와 role-mismatch 사례가 각각 1개 이상 있다 | learner-text-candidate | long-or-dense |
| src/content/missions.test.ts:57:7 | text | 미션에 제시되는 모든 표현이 그 상황에 대해 검수되어 있다 | learner-text-candidate | — |
| src/content/missions.test.ts:69:7 | text | 모든 표현에 featureTags가 있고 문구 목록에 등록되어 있다 | learner-text-candidate | — |
| src/content/missions.test.ts:78:7 | text | 모든 미션에 검수 메타데이터와 오개념 방지 문구가 있다 | learner-text-candidate | — |
| src/content/missions.test.ts:86:7 | text | 모든 미션은 교과 검수 승인(approved) 상태로만 배포된다 | learner-text-candidate | — |
| src/content/missions.test.ts:93:7 | text | 상황판 선택지에 정답인 관계와 장소가 포함되어 있다 | feedback-or-error | — |
| src/content/missions.test.ts:102:7 | text | 표현 비교 질문은 정답 진술을 정확히 하나 가진다 | feedback-or-error | — |
| src/content/missions.test.ts:113:7 | text | 수정 옵션은 어색하거나 뜻이 바뀐 표현에서 검수된 자연스러운 표현으로 이어진다 | learner-text-candidate | — |
| src/content/missions.test.ts:117:10 | text | ${mission.id} 수정 옵션 수 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/content/missions.test.ts:128:7 | text | 장면 설명은 어린이용 문장으로 제공된다 | learner-text-candidate | — |
| src/content/missions.ts:12:12 | text | 선생님, 한 번 더 설명해 주세요. | learner-text-candidate | repeated-text |
| src/content/missions.ts:19:12 | text | 선생님, 다시 설명해 주실 수 있나요? | learner-text-candidate | repeated-text |
| src/content/missions.ts:26:12 | text | 선생님, 다시 설명해요. | learner-text-candidate | repeated-text |
| src/content/missions.ts:33:12 | text | 다시 설명해. | learner-text-candidate | repeated-text |
| src/content/missions.ts:42:12 | text | 우리 이 책 같이 읽자. | learner-text-candidate | — |
| src/content/missions.ts:49:12 | text | 같이 읽어 볼래? | learner-text-candidate | repeated-text |
| src/content/missions.ts:56:12 | text | 함께 독서하시겠습니까? | learner-text-candidate | — |
| src/content/missions.ts:63:12 | text | 너는 이 책을 읽어. | learner-text-candidate | — |
| src/content/missions.ts:72:12 | text | 죄송하지만, 도서관이 어디인지 알려 주세요. | learner-text-candidate | — |
| src/content/missions.ts:79:12 | text | 도서관에 가는 길을 여쭤봐도 될까요? | learner-text-candidate | — |
| src/content/missions.ts:86:12 | text | 도서관 어디예요? | learner-text-candidate | — |
| src/content/missions.ts:93:12 | text | 길을 알려. | learner-text-candidate | — |
| src/content/missions.ts:102:12 | text | 학생 여러분은 복도로 천천히 이동해 주세요. | learner-text-candidate | — |
| src/content/missions.ts:109:12 | text | 학생 여러분은 복도로 천천히 이동해 주시기 바랍니다. | learner-text-candidate | — |
| src/content/missions.ts:116:12 | text | 우리 이제 복도로 갈까요? | learner-text-candidate | — |
| src/content/missions.ts:123:12 | text | 복도로 가지 마세요. | learner-text-candidate | — |
| src/content/missions.ts:132:12 | text | 할머니, 식사하셨어요? | learner-text-candidate | — |
| src/content/missions.ts:139:12 | text | 할아버지, 진지 드셨어요? | learner-text-candidate | — |
| src/content/missions.ts:146:12 | text | 밥 먹었어요? | learner-text-candidate | — |
| src/content/missions.ts:153:12 | text | 식사하자. | learner-text-candidate | — |
| src/content/missions.ts:162:12 | text | 자료 정리를 맡아 줄래? | learner-text-candidate | — |
| src/content/missions.ts:169:12 | text | 자료 정리를 부탁해도 될까? | learner-text-candidate | — |
| src/content/missions.ts:176:12 | text | 자료 정리를 해 주시겠습니까? | learner-text-candidate | — |
| src/content/missions.ts:183:12 | text | 자료 정리해. | learner-text-candidate | — |
| src/content/missions.ts:197:8 | text | 수업 시간에 방금 배운 설명을 잘 이해하지 못했어요. 교실에서 선생님께 다시 설명해 달라고 말하려고 해요. | learner-text-candidate | long-or-dense, shaming-tone |
| src/content/missions.ts:206:8 | text | 국어 교과 의사소통 활동을 참고해 자체 제작한 고정 장면. 교사 검수 대기(pending). | learner-text-candidate | — |
| src/content/missions.ts:209:8 | text | 공손한 말은 무섭거나 낮은 뜻이 아니에요. 교실에서 선생님께 부탁할 때 쓰는 상황의 말투예요. | learner-text-candidate | — |
| src/content/missions.ts:213:16 | text | 두 문장은 모두 설명해 달라고 부탁하는 뜻이에요. 어떤 점이 달라요? | learner-text-candidate | — |
| src/content/missions.ts:215:50 | text | 말을 듣는 상대가 달라요. | learner-text-candidate | — |
| src/content/missions.ts:218:18 | text | 문장 끝이 주는 느낌이 달라요. | learner-text-candidate | repeated-text |
| src/content/missions.ts:221:49 | text | 뜻이 완전히 달라요. | learner-text-candidate | — |
| src/content/missions.ts:228:23 | text | 설명해 주실 수 있나요? | learner-text-candidate | repeated-text |
| src/content/missions.ts:236:23 | text | 한 번 더 설명해 주세요. | learner-text-candidate | — |
| src/content/missions.ts:249:8 | text | 쉬는 시간에 운동장에서 친한 친구에게 책을 같이 읽자고 제안하려고 해요. | learner-text-candidate | — |
| src/content/missions.ts:258:8 | text | 친한 사이 대화 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending). | learner-text-candidate | — |
| src/content/missions.ts:261:8 | text | 친구에게 공식적인 말을 쓰면 거리가 생겨 보여요. 친구와 어른을 값으로 나누는 게 아니라 상황의 격식을 고르는 일이에요. | learner-text-candidate | long-or-dense |
| src/content/missions.ts:265:16 | text | 두 문장은 모두 책을 같이 읽자는 제안이에요. 어떤 점이 달라요? | learner-text-candidate | — |
| src/content/missions.ts:269:18 | text | 끝맺음이 만드는 친근함이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:272:47 | text | 책을 읽는 사람이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:273:45 | text | 읽으려는 책이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:280:23 | text | 읽어 볼래? | learner-text-candidate | — |
| src/content/missions.ts:288:23 | text | 같이 읽자. | learner-text-candidate | — |
| src/content/missions.ts:301:8 | text | 동네에서 도서관으로 가는 길을 잘 모르겠어요. 지나가던 이웃 어른께 길을 물어보려고 해요. | learner-text-candidate | — |
| src/content/missions.ts:310:8 | text | 동네 인사·질문 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending). | learner-text-candidate | — |
| src/content/missions.ts:313:8 | text | 처음 만나거나 부탁하는 어른께는 조심스러운 끝맺음이 어울려요. 어른이라는 이유가 아니라 상황에 어울리는 표현을 고르는 거예요. | learner-text-candidate | long-or-dense |
| src/content/missions.ts:317:16 | text | 두 문장은 모두 길을 묻는 질문이에요. 어떤 점이 달라요? | learner-text-candidate | — |
| src/content/missions.ts:319:53 | text | 공손한 느낌이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:320:48 | text | 묻는 장소가 달라요. | learner-text-candidate | — |
| src/content/missions.ts:321:47 | text | 가려고 하는 곳이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:328:23 | text | 알려 주세요. | learner-text-candidate | — |
| src/content/missions.ts:336:23 | text | 여쭤봐도 될까요? | learner-text-candidate | — |
| src/content/missions.ts:349:8 | text | 학교 방송에서 복도에서 뛰지 않고 천천히 걸어 달라고 전교 학생에게 안내하려고 해요. | instruction | — |
| src/content/missions.ts:358:8 | text | 학교 방송 안내 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending). | instruction | — |
| src/content/missions.ts:361:8 | text | 방송은 보이지 않는 여러 사람을 위한 자리예요. 친구에게 하는 말투와는 격식이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:365:16 | text | 두 문장은 모두 복도 이동을 안내하는 말이에요. 어떤 점이 달라요? | instruction | — |
| src/content/missions.ts:367:55 | text | 말을 듣는 대상이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:370:18 | text | 듣는 이에게 주는 격식의 느낌이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:373:52 | text | 안내하는 장소가 달라요. | instruction | — |
| src/content/missions.ts:380:23 | text | 이동해 주세요. | learner-text-candidate | repeated-text |
| src/content/missions.ts:388:23 | text | 이동해 주시기 바랍니다. | learner-text-candidate | — |
| src/content/missions.ts:401:8 | text | 집에서 저녁을 준비하기 전에 가족 어른께 식사를 하셨는지 물어보려고 해요. | learner-text-candidate | — |
| src/content/missions.ts:410:8 | text | 가족 대화 장면. 진지·드시다 등 가정·지역·세대별 차이가 있는 어휘를 포함하므로 docs/content-review.md 승인 필요. 교사 검수 대기(pending). | learner-text-candidate | long-or-dense |
| src/content/missions.ts:413:8 | text | 식사하셨어요, 진지 드셨어요 같은 높임 말은 어른을 높이는 마음을 나타내요. 가정과 지역에 따라 쓰는 낱말이 달라도 괜찮아요. | learner-text-candidate | long-or-dense |
| src/content/missions.ts:417:16 | text | 두 문장은 모두 어른께 식사를 물어보는 말이에요. 어떤 점이 달라요? | learner-text-candidate | — |
| src/content/missions.ts:419:51 | text | 쓰는 높임 낱말이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:420:50 | text | 물어보는 시간이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:421:50 | text | 집이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:428:23 | text | 식사하셨어요? | learner-text-candidate | — |
| src/content/missions.ts:436:23 | text | 진지 드셨어요? | learner-text-candidate | — |
| src/content/missions.ts:449:8 | text | 모둠 활동 시간에 모둠 친구들에게 자료 정리를 맡아 달라고 부탁하려고 해요. | learner-text-candidate | — |
| src/content/missions.ts:458:8 | text | 모둠 활동 협력 장면을 자체 제작한 고정 장면. 교사 검수 대기(pending). | learner-text-candidate | — |
| src/content/missions.ts:461:8 | text | 부탁은 상대가 해도 되는지 묻는 말이에요. 명령은 같은 뜻이라도 부탁이 아니게 만들어요. | learner-text-candidate | — |
| src/content/missions.ts:465:16 | text | 두 문장은 모두 자료 정리를 부탁하는 말이에요. 어떤 점이 달라요? | learner-text-candidate | — |
| src/content/missions.ts:469:18 | text | 부탁의 다정한 느낌이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:472:47 | text | 정리할 자료가 달라요. | learner-text-candidate | — |
| src/content/missions.ts:473:44 | text | 모둠이 달라요. | learner-text-candidate | — |
| src/content/missions.ts:480:23 | text | 맡아 줄래? | learner-text-candidate | — |
| src/content/missions.ts:488:23 | text | 부탁해도 될까? | learner-text-candidate | — |
| src/content/validateContent.test.ts:16:11 | text | 콘텐츠 무결성 검사기 | learner-text-candidate | — |
| src/content/validateContent.test.ts:17:7 | text | 실제 콘텐츠는 검사를 통과한다 | learner-text-candidate | — |
| src/content/validateContent.test.ts:21:7 | text | 미션이 5개만 있으면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:27:7 | text | 미션 ID가 중복되면 실패한다 | feedback-or-error | missing-term-explanation, technical-or-internal |
| src/content/validateContent.test.ts:33:7 | text | 존재하지 않는 표현을 참조하면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:42:7 | text | sourceNote가 비어 있으면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:48:7 | text | 검수 상태가 없으면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:56:7 | text | misconceptionGuard가 비어 있으면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:62:7 | text | 복수 정답이 1개뿐이면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:71:7 | text | 수정 옵션의 결과가 검수된 정답이 아니면 실패한다 | feedback-or-error | — |
| src/content/validateContent.test.ts:84:7 | text | 문구 목록에 없는 근거 키를 쓰면 실패한다 | feedback-or-error | — |
| src/content/validateContent.ts:12:61 | text | ; } /** 판정 계약이 반드시 참조하는 기본 근거 키. */ const REQUIRED_BASE_EVIDENCE_KEYS = [ "evidence.fit.appropriate", "evidence.fit.awkward", "evidence.fit.mismatch", "evidence.hold.not-reviewed", "evidence.goal.retry", "evidence.compare.retry", "evidence.repair.done", "evidence.repair.retry", ] as const; export function validateHonorificContent(content: HonorificContent): void { const { missions, expressions, evidenceCatalog: catalog } = content; const seenMissionIds = new Set | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:30:41 | text | (); for (const mission of missions) { if (seenMissionIds.has(mission.id)) { throw new Error(`미션 ID 중복: ${mission.id}`); } seenMissionIds.add(mission.id); } if (missions.length !== 6) { throw new Error( `고정 미션은 정확히 6개여야 합니다. 현재 ${missions.length}개입니다.`, ); } for (const mission of missions) { validateMission(mission, expressions, catalog); } validateExpressionRegistry(missions, expressions, catalog); for (const key of REQUIRED_BASE_EVIDENCE_KEYS) { if (!catalog[key]) { throw new Error(`문구 목록에 필요한 근거 키가 없습니다: ${key}`); } } } function validateMission( mission: HonorificMission, expressions: Readonly | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:33:24 | text | 미션 ID 중복: ${mission.id} | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:39:8 | text | 고정 미션은 정확히 6개여야 합니다. 현재 ${missions.length}개입니다. | learner-text-candidate | — |
| src/content/validateContent.ts:51:24 | text | 문구 목록에 필요한 근거 키가 없습니다: ${key} | feedback-or-error | — |
| src/content/validateContent.ts:59:44 | text | , ): void { if (!mission.sourceNote) { throw new Error(`${mission.id}: sourceNote 검수 메모가 필요합니다.`); } if (mission.reviewStatus !== "pending" && mission.reviewStatus !== "approved") { throw new Error(`${mission.id}: reviewStatus는 pending 또는 approved여야 합니다.`); } if (!mission.misconceptionGuard) { throw new Error(`${mission.id}: misconceptionGuard 오개념 방지 문구가 필요합니다.`); } if (!mission.contextText \|\| mission.contextText.length | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:62:22 | text | ${mission.id}: sourceNote 검수 메모가 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:65:22 | text | ${mission.id}: reviewStatus는 pending 또는 approved여야 합니다. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:68:22 | text | ${mission.id}: misconceptionGuard 오개념 방지 문구가 필요합니다. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:71:22 | text | ${mission.id}: contextText 장면 설명이 너무 짧습니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:75:22 | text | ${mission.id}: relationChoices에 올바른 관계가 포함되어야 합니다. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:78:22 | text | ${mission.id}: settingChoices에 올바른 장소가 포함되어야 합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:84:10 | text | ${mission.id}: 레지스트리에 없는 표현을 참조합니다: ${expressionId} | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:91:22 | text | ${mission.id}: validExpressionIds에 중복이 있습니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:95:8 | text | ${mission.id}: 복수 정답이 2개 미만입니다. 검수된 복수 해법이 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:101:10 | text | ${mission.id}: validExpressionIds ${validId}은(는) expressionIds에 없습니다. | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:106:10 | text | ${mission.id}: 정답 표현 ${validId}이(가) 이 상황에서 검수되지 않았습니다. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:112:22 | text | expressions[expressionId].fitOverrides[mission.id], ); if (!fits.includes("possible-but-awkward")) { throw new Error(`${mission.id}: possible-but-awkward 사례가 필요합니다.`); } if (!fits.includes("role-mismatch")) { throw new Error(`${mission.id}: role-mismatch 사례가 필요합니다.`); } validateCompareQuestion(mission.id, mission.compareQuestion); validateRepairOptions(mission, mission.repairOptions, validSet, catalog); } function validateCompareQuestion( missionId: string, question: CompareQuestion, ): void { if (!question.prompt) { throw new Error(`${missionId}: compareQuestion.prompt가 필요합니다.`); } if (question.choices.length | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:115:22 | text | ${mission.id}: possible-but-awkward 사례가 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:118:22 | text | ${mission.id}: role-mismatch 사례가 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:130:22 | text | ${missionId}: compareQuestion.prompt가 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:133:22 | text | ${missionId}: 비교 선택지가 2개 이상 필요합니다. | feedback-or-error | multiple-actions, technical-or-internal |
| src/content/validateContent.ts:135:59 | text | choice.correct).length; if (correctCount !== 1) { throw new Error( `${missionId}: 비교 질문의 정답 진술은 정확히 1개여야 합니다. 현재 ${correctCount}개.`, ); } } function validateRepairOptions( mission: HonorificMission, options: HonorificMission["repairOptions"], validSet: ReadonlySet | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:138:8 | text | ${missionId}: 비교 질문의 정답 진술은 정확히 1개여야 합니다. 현재 ${correctCount}개. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:150:22 | text | ${mission.id}: 수정 옵션이 최소 1개 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:152:40 | text | (); for (const option of options) { if (seenOptionIds.has(option.id)) { throw new Error(`${mission.id}: 수정 옵션 ID 중복: ${option.id}`); } seenOptionIds.add(option.id); if (!mission.expressionIds.includes(option.fromExpressionId)) { throw new Error( `${mission.id}: 수정 출발 표현 ${option.fromExpressionId}은(는) 이 미션에 없습니다.`, ); } if (validSet.has(option.fromExpressionId)) { throw new Error( `${mission.id}: 수정 출발 표현은 이미 자연스러운 표현일 수 없습니다: ${option.fromExpressionId}`, ); } if (!validSet.has(option.resultExpressionId)) { throw new Error( `${mission.id}: 수정 결과 ${option.resultExpressionId}은(는) 검수된 복수 정답이 아닙니다. resultExpressionId를 확인하세요.`, ); } if (!option.chosenBlock) { throw new Error(`${mission.id}: 수정 옵션 ${option.id}에 chosenBlock이 필요합니다.`); } if (!catalog[option.evidenceKey]) { throw new Error( `${mission.id}: 수정 옵션 ${option.id}의 근거 키가 문구 목록에 없습니다: ${option.evidenceKey}`, ); } } } function validateExpressionRegistry( missions: readonly HonorificMission[], expressions: Readonly | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:155:24 | text | ${mission.id}: 수정 옵션 ID 중복: ${option.id} | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:160:10 | text | ${mission.id}: 수정 출발 표현 ${option.fromExpressionId}은(는) 이 미션에 없습니다. | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:165:10 | text | ${mission.id}: 수정 출발 표현은 이미 자연스러운 표현일 수 없습니다: ${option.fromExpressionId} | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:170:10 | text | ${mission.id}: 수정 결과 ${option.resultExpressionId}은(는) 검수된 복수 정답이 아닙니다. resultExpressionId를 확인하세요. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:174:24 | text | ${mission.id}: 수정 옵션 ${option.id}에 chosenBlock이 필요합니다. | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:178:10 | text | ${mission.id}: 수정 옵션 ${option.id}의 근거 키가 문구 목록에 없습니다: ${option.evidenceKey} | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:189:44 | text | (); for (const expression of Object.values(expressions)) { if (seenExpressionIds.has(expression.id)) { throw new Error(`표현 ID 중복: ${expression.id}`); } seenExpressionIds.add(expression.id); if (expression.featureTags.length | feedback-or-error | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:192:24 | text | 표현 ID 중복: ${expression.id} | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:196:24 | text | ${expression.id}: featureTags가 최소 1개 필요합니다. | feedback-or-error | technical-or-internal |
| src/content/validateContent.ts:201:12 | text | ${expression.id}: featureTag ${tag}의 어린이용 문구가 없습니다. | learner-text-candidate | long-or-dense, technical-or-internal |
| src/content/validateContent.ts:218:26 | text | ${mission.id}: 문구 목록에 ${key}가 없습니다. | feedback-or-error | technical-or-internal |
| src/domain/honorificEvaluator.test.ts:19:34 | text | 미션 없음: ${id} | feedback-or-error | technical-or-internal |
| src/domain/honorificEvaluator.test.ts:25:37 | text | 표현 없음: ${id} | feedback-or-error | technical-or-internal |
| src/domain/honorificEvaluator.test.ts:29:11 | text | evaluateContext — 복수 적합 표현 (10건 이상) | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:45:9 | text | ${missionId}에서 ${expressionId}을(를) 적합으로 인정한다 | learner-text-candidate | technical-or-internal |
| src/domain/honorificEvaluator.test.ts:57:11 | text | evaluateContext — 뜻은 통하지만 어색한 표현 (6건) | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:68:9 | text | ${missionId}에서 ${expressionId}을(를) possible-but-awkward로 분류한다 | learner-text-candidate | long-or-dense, technical-or-internal |
| src/domain/honorificEvaluator.test.ts:82:11 | text | evaluateContext — 의미 역할 불일치 (6건) | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:93:9 | text | ${missionId}에서 ${expressionId}을(를) role-mismatch로 분류한다 | learner-text-candidate | long-or-dense, technical-or-internal |
| src/domain/honorificEvaluator.test.ts:106:11 | text | evaluateRepair — 낱말·끝맺음 최소 수정 (미션별 1건 이상, 총 6건 이상) | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:107:7 | text | 모든 미션에서 각 수정 옵션이 검수된 자연스러운 표현으로 완성된다 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:120:7 | text | 등록되지 않은 수정 옵션은 받아들이지 않는다 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:126:7 | text | 판단 보류를 정식 결과로 반환한다 (검수 목록 밖 조합) | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:136:7 | text | 잘못된 입력(검수되지 않은 조합의 fit 조회)은 예외로 중단한다 | input | abstract-or-formal |
| src/domain/honorificEvaluator.test.ts:145:7 | text | 레지스트리에 없는 표현 조회는 예외로 중단한다 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:150:11 | text | 근거와 대안 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:151:7 | text | 결과에 어린이용 evidenceKeys와 대안 ID를 반환한다 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/domain/honorificEvaluator.test.ts:164:7 | text | listValidAlternatives는 검수된 두 표현을 모두 돌려준다 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/domain/honorificEvaluator.test.ts:175:7 | text | listFocusExpressions는 적합 판단 대상(어색·불일치)만 돌려준다 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:187:7 | text | listCompareExpressions는 자연스러운 표현과 어색한 표현을 나란히 돌려준다 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:196:11 | text | 상황판과 비교 판정 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:197:7 | text | 관계·장소 선택은 정답 여부를 판정한다 | feedback-or-error | — |
| src/domain/honorificEvaluator.test.ts:205:7 | text | 말하기 목적 선택을 판정하고 근거를 돌려준다 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:215:7 | text | 비교 질문 선택을 판정한다 | learner-text-candidate | multiple-actions |
| src/domain/honorificEvaluator.test.ts:223:11 | text | 불변성 | learner-text-candidate | — |
| src/domain/honorificEvaluator.test.ts:224:7 | text | 입력을 변이하지 않는다(readonly 동결 입력) | input | abstract-or-formal, multiple-actions |
| src/domain/honorificEvaluator.ts:22:22 | text | 레지스트리에 없는 표현입니다: ${expressionId} | feedback-or-error | technical-or-internal |
| src/domain/honorificEvaluator.ts:40:6 | text | 표현 ${expression.id}은(는) 상황 ${mission.id}에 대해 검수되지 않았습니다. | learner-text-candidate | long-or-dense, technical-or-internal |
| src/domain/honorificEvaluator.ts:218:22 | text | ${mission.id}: possible-but-awkward 표현이 필요합니다. | feedback-or-error | technical-or-internal |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:6:11 | text | 입구 화면 | learner-text-candidate | — |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:7:7 | text | 학습 목표와 6개 미션, 예상 시간, 저장하지 않음 안내를 보여 준다 | instruction | — |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:14:25 | text | 수업 중에 선생님께 다시 설명 부탁하기 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:17:25 | text | 학교 방송으로 복도 이동 안내하기 | instruction | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:20:25 | text | 모둠 활동에서 자료 정리 부탁하기 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:26:7 | text | 시작 버튼은 네이티브 버튼이라 Enter와 Space로 작동한다 | learner-text-candidate | — |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:31:43 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.test.tsx:31:61 | text | 활동 시작하기 | button-or-action | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.tsx:7:26 | text | void; } export function EntranceScreen({ onStart }: EntranceScreenProps) { return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/honorific-switchboard/EntranceScreen.tsx:12:47 | aria-label | 활동 소개 | aria-label | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:15:34 | text | 상황에 맞는 표현 찾기 | learner-text-candidate | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:16:43 | text | 상황을 먼저 읽고, | heading | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:18:19 | text | 맞는 표현을 골라요. | learner-text-candidate | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:21:41 | text | 말높임은 사람을 높고 낮게 세우는 일이 아니라, 누구에게·어디에서·왜 말하는지 생각하고 어울리는 표현을 고르는 일이에요. | learner-text-candidate | long-or-dense |
| src/features/honorific-switchboard/EntranceScreen.tsx:26:36 | text | primary | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.tsx:26:63 | text | 활동 시작하기 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.tsx:29:43 | text | 예상 시간: 15~25분 · 미션 6개 | learner-text-candidate | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:38:34 | text | 오늘의 학습 흐름 | learner-text-candidate | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:39:41 | text | 여섯 개의 상황을 살펴봐요 | heading | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:40:58 | aria-label | 살펴볼 미션 | aria-label | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:43:69 | text | {index + 1} | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/EntranceScreen.tsx:46:23 | text | {missionTitles[mission.id]} | learner-text-candidate | missing-term-explanation, repeated-text, technical-or-internal |
| src/features/honorific-switchboard/EntranceScreen.tsx:52:49 | text | 기록 안내 | instruction | — |
| src/features/honorific-switchboard/EntranceScreen.tsx:53:43 | text | 여기서 고른 응답은 저장하지 않아요. 새로고침하면 사라져요. | learner-text-candidate | ambiguous-reference |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:20:11 | text | 필수 다음 행동의 gi-pulse | learner-text-candidate | — |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:21:7 | text | 상황에 대어 보기 버튼에만 맥박이 붙는다 | learner-text-candidate | — |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:23:30 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:23:48 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:28:7 | text | 말하기 목적 단계의 다음 버튼에는 맥박이 없다 | learner-text-candidate | — |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:32:38 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:32:56 | text | 선생님 | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:33:38 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:33:56 | text | 교실 | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:34:38 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:34:56 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:35:30 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/EssentialMotion.test.tsx:35:48 | text | 다음 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:36:36 | text | 비교 정답 없음 | feedback-or-error | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:58:34 | text | 비교 정답 없음 | feedback-or-error | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:81:11 | text | 상황판 단계 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:82:7 | text | 관계와 장소를 모두 확인해야 상황에 대어 보기가 활성화된다 | learner-text-candidate | multiple-conditions |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:87:45 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:87:63 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:90:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:91:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:95:7 | text | 선택 상태는 체크·선택됨 배지·aria-pressed로 함께 표시된다 | learner-text-candidate | missing-term-explanation, multiple-actions, technical-or-internal |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:98:36 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:102:36 | text | 선택됨 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:105:7 | text | 관계를 잘못 고르면 근거 피드백을 보여 준다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:108:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:109:59 | text | 선생님 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:112:7 | text | 키보드(Tab + Enter)로도 같은 선택을 만든다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:115:36 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:122:11 | text | 말하기 목적 단계 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:123:7 | text | 목적을 맞히면 다음 단계(표현 비교)가 열린다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:128:36 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:128:54 | text | 다음 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:130:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:136:11 | text | 표현 비교 단계 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:137:7 | text | 두 문장을 나란히 보여 주고 같아진 뜻·달라진 느낌을 고르게 한다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:142:30 | text | 선생님, 한 번 더 설명해 주세요. | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:143:30 | text | 선생님, 다시 설명해요. | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:146:34 | text | 오답 진술 없음 | feedback-or-error | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:147:40 | text | button | button-or-action, feedback-or-error | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:148:59 | text | 다시 나란히 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:151:36 | text | 정답 진술 없음 | feedback-or-error | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:152:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:153:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:153:58 | text | 다음 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:155:25 | text | 각 문장이 이 상황에 어떻게 맞는지 판단해 보세요. | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:160:11 | text | 적합성 판단 단계 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:161:7 | text | 어색한 표현과 뜻이 바뀐 표현을 각각 분류해야 진행한다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:170:49 | text | button | button-or-action, feedback-or-error | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:172:49 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:175:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:175:58 | text | 다음 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:176:30 | text | 고쳐 쓰기 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:180:11 | text | 수정판 단계 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:181:7 | text | 블록을 하나 고르면 검수된 수정 문장을 보여 주고 필수 버튼으로 진행한다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:188:45 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:188:63 | text | 수정 표현 확인 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:191:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:194:48 | text | gi-pulse | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:197:30 | text | 같은 상황에서 쓸 수 있는 여러 자연스러운 표현이에요. | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:201:11 | text | 다른 표현 단계 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:202:7 | text | 검수된 두 표현과 근거를 보여 주고 기록으로 넘어간다 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:210:40 | text | button | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.test.tsx:210:58 | text | 기록 남기기 | button-or-action | repeated-text |
| src/features/honorific-switchboard/ExpressionWorkbench.tsx:15:45 | text | ; } /** 학습 단계 화면 — 단계별로 상황판→목적→비교→판단→수정→다른 표현 순서로 진행한다. */ export function ExpressionWorkbench({ state, dispatch }: ExpressionWorkbenchProps) { const mission = missions[state.missionIndex]; const record = state.responses[mission.id]; const stepProps = { mission, missionIndex: state.missionIndex, record, dispatch }; return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/honorific-switchboard/ExpressionWorkbench.tsx:25:48 | aria-label | 학습 화면 | aria-label | — |
| src/features/honorific-switchboard/ExpressionWorkbench.tsx:28:34 | text | 지금 살펴보는 상황 | learner-text-candidate | — |
| src/features/honorific-switchboard/ExpressionWorkbench.tsx:29:51 | text | {missionTitles[mission.id]} | learner-text-candidate | missing-term-explanation, repeated-text, technical-or-internal |
| src/features/honorific-switchboard/ExpressionWorkbench.tsx:31:52 | text | {state.missionIndex + 1} / {missions.length} 미션 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/features/honorific-switchboard/FeedbackPanel.tsx:20:40 | text | Boolean(text)), ...messages, ]; return ( | feedback-or-error | — |
| src/features/honorific-switchboard/FeedbackPanel.tsx:26:55 | text | true | feedback-or-error | — |
| src/features/honorific-switchboard/FeedbackPanel.tsx:26:61 | text | {tone === "good" ? "✓" : "?"} | feedback-or-error | — |
| src/features/honorific-switchboard/steps/AlternativesStep.tsx:24:39 | text | 같은 상황에서 쓸 수 있는 여러 자연스러운 표현이에요. | instruction | repeated-text |
| src/features/honorific-switchboard/steps/AlternativesStep.tsx:39:10 | text | 두 표현 모두 자연스러워요. 상황과 마음에 따라 고를 수 있어요. 가정·지역에 따라 다른 표현을 쓰는 것도 괜찮아요. | learner-text-candidate | long-or-dense |
| src/features/honorific-switchboard/steps/AlternativesStep.tsx:50:10 | text | 기록 남기기 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/steps/ChipButton.tsx:5:26 | text | void; readonly children: ReactNode; } /** 선택 상태를 체크·굵기·테두리·선택됨 배지·aria-pressed로 함께 표시한다(계획 §10). */ export function ChipButton({ selected, onClick, children }: ChipButtonProps) { return ( | button-or-action | long-or-dense, multiple-actions, technical-or-internal |
| src/features/honorific-switchboard/steps/ChipButton.tsx:17:6 | text | {selected && ( | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/ChipButton.tsx:21:16 | text | )} {children} {selected && ( | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/ChipButton.tsx:25:58 | text | 선택됨 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/steps/CompareStep.tsx:34:39 | text | 두 문장을 나란히 읽어 보세요. | instruction | — |
| src/features/honorific-switchboard/steps/CompareStep.tsx:37:48 | text | 표현 A · 자연스러운 말 | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/CompareStep.tsx:41:48 | text | 표현 B · 살펴볼 말 | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/CompareStep.tsx:60:14 | text | {evaluation && !evaluation.correct && ( | feedback-or-error | repeated-text |
| src/features/honorific-switchboard/steps/CompareStep.tsx:64:20 | title | 다시 생각해 볼까요? | title | repeated-text |
| src/features/honorific-switchboard/steps/CompareStep.tsx:66:13 | text | )} {evaluation?.correct && ( | feedback-or-error | repeated-text |
| src/features/honorific-switchboard/steps/CompareStep.tsx:71:20 | title | 같아진 뜻과 달라진 느낌을 찾았어요! | title | — |
| src/features/honorific-switchboard/steps/CompareStep.tsx:81:10 | text | 다음 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/steps/ContextStep.tsx:46:17 | text | 누구에게 말하나요? | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/ContextStep.tsx:55:16 | text | {relationLabels[relation]} | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/ContextStep.tsx:60:14 | text | {relationWrong && ( | feedback-or-error | — |
| src/features/honorific-switchboard/steps/ContextStep.tsx:64:20 | title | 다시 생각해 볼까요? | title | repeated-text |
| src/features/honorific-switchboard/steps/ContextStep.tsx:72:17 | text | 어디에서 말하나요? | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/ContextStep.tsx:81:16 | text | {settingLabels[setting]} | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/ContextStep.tsx:86:14 | text | {settingWrong && ( | feedback-or-error | — |
| src/features/honorific-switchboard/steps/ContextStep.tsx:90:20 | title | 다시 생각해 볼까요? | title | repeated-text |
| src/features/honorific-switchboard/steps/ContextStep.tsx:103:10 | text | 상황에 대어 보기 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/steps/FitStep.tsx:38:39 | text | 각 문장이 이 상황에 어떻게 맞는지 판단해 보세요. | instruction | repeated-text |
| src/features/honorific-switchboard/steps/FitStep.tsx:59:20 | text | {fitLabels[candidate]} | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/features/honorific-switchboard/steps/FitStep.tsx:64:18 | text | {chosen !== undefined && chosen !== fit && ( | feedback-or-error | technical-or-internal |
| src/features/honorific-switchboard/steps/FitStep.tsx:68:24 | title | 다시 생각해 볼까요? | title | repeated-text |
| src/features/honorific-switchboard/steps/FitStep.tsx:70:17 | text | )} {chosen !== undefined && chosen === fit && ( | feedback-or-error | technical-or-internal |
| src/features/honorific-switchboard/steps/FitStep.tsx:75:24 | title | 좋아요! | title | repeated-text |
| src/features/honorific-switchboard/steps/FitStep.tsx:91:10 | text | 다음 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/steps/GoalStep.tsx:32:39 | text | 무엇을 하려고 말하나요? | instruction | — |
| src/features/honorific-switchboard/steps/GoalStep.tsx:34:17 | text | 말하기 목적 고르기 | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/GoalStep.tsx:43:16 | text | {goalLabels[goal]}{" "} | hint | — |
| src/features/honorific-switchboard/steps/GoalStep.tsx:45:65 | text | — {goalDescriptions[goal]} | hint | — |
| src/features/honorific-switchboard/steps/GoalStep.tsx:51:14 | text | {evaluation && !evaluation.correct && ( | feedback-or-error | repeated-text |
| src/features/honorific-switchboard/steps/GoalStep.tsx:55:20 | title | 다시 생각해 볼까요? | title | repeated-text |
| src/features/honorific-switchboard/steps/GoalStep.tsx:57:13 | text | )} {evaluation?.correct && ( | feedback-or-error | repeated-text |
| src/features/honorific-switchboard/steps/GoalStep.tsx:62:20 | title | 찾았어요! | title | — |
| src/features/honorific-switchboard/steps/GoalStep.tsx:72:10 | text | 다음 | learner-text-candidate | repeated-text |
| src/features/honorific-switchboard/steps/RepairStep.tsx:36:37 | text | 고쳐 쓰기 | heading | repeated-text |
| src/features/honorific-switchboard/steps/RepairStep.tsx:38:10 | text | 이 문장은 이 고정 장면에서는 어색해요. 바꿀 블록을 하나 골라 자연스러운 표현으로 완성해 보세요. | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/RepairStep.tsx:43:17 | text | 어떤 블록을 넣을까요? | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/RepairStep.tsx:63:46 | text | 검수된 자연스러운 표현이에요. | learner-text-candidate | — |
| src/features/honorific-switchboard/steps/RepairStep.tsx:67:20 | title | 고쳤어요! | title | — |
| src/features/honorific-switchboard/steps/RepairStep.tsx:78:10 | text | 수정 표현 확인 | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.test.tsx:30:36 | text | 비교 정답 없음 | feedback-or-error | repeated-text |
| src/features/report/LearningReport.test.tsx:45:11 | text | 대화 기록 | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.test.tsx:46:7 | text | 미션별로 상황·처음 판단·근거·수정 결과를 보여 준다 | learner-text-candidate | — |
| src/features/report/LearningReport.test.tsx:49:30 | text | 1. 수업 중에 선생님께 다시 설명 부탁하기 | learner-text-candidate | — |
| src/features/report/LearningReport.test.tsx:50:30 | text | 6. 모둠 활동에서 자료 정리 부탁하기 | learner-text-candidate | — |
| src/features/report/LearningReport.test.tsx:53:33 | text | 선생님, 다시 설명해요. | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.test.tsx:54:33 | text | 뜻은 통하지만, 이 상황에서는 어색해요 | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.test.tsx:57:30 | text | 선생님, 다시 설명해 주실 수 있나요? | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.test.tsx:60:30 | text | 같이 읽어 볼래? | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.test.tsx:63:7 | text | 사람을 예절 점수·등급·순위로 평가하지 않는다 | learner-text-candidate | — |
| src/features/report/LearningReport.test.tsx:70:7 | text | 인쇄하기와 다시 하기, 새로고침 안내를 제공한다 | instruction | — |
| src/features/report/LearningReport.test.tsx:77:40 | text | button | button-or-action | repeated-text |
| src/features/report/LearningReport.test.tsx:77:58 | text | 인쇄하기 | button-or-action | repeated-text |
| src/features/report/LearningReport.test.tsx:80:40 | text | button | button-or-action | repeated-text |
| src/features/report/LearningReport.test.tsx:80:58 | text | 처음부터 다시 하기 | button-or-action | repeated-text |
| src/features/report/LearningReport.test.tsx:87:7 | text | 인쇄 CSS는 A4 세로·검정 텍스트·제어 버튼 숨김을 선언한다 | learner-text-candidate | — |
| src/features/report/LearningReport.tsx:21:28 | text | void; } /** 대화 기록 — 점수·순위 없이 최초 판단·근거·수정 결과를 미션별로 보여 준다. */ export function LearningReport({ state, onRestart }: LearningReportProps) { return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/report/LearningReport.tsx:27:45 | aria-label | 대화 기록 | aria-label | repeated-text |
| src/features/report/LearningReport.tsx:29:39 | text | 이 기록은 점수나 순위가 아니라, 무엇을 근거로 판단하고 어떻게 고쳤는지 모아 본 거예요. | learner-text-candidate | — |
| src/features/report/LearningReport.tsx:33:39 | text | 기록은 저장하지 않아요. 새로고침하면 사라져요. 남겨 두려면 인쇄해 주세요. | learner-text-candidate | — |
| src/features/report/LearningReport.tsx:53:17 | text | {index + 1}. {missionTitles[mission.id]} | heading | missing-term-explanation, technical-or-internal |
| src/features/report/LearningReport.tsx:56:16 | text | 누구에게: {relationLabels[mission.relation]} · 어디에서:{" "} {settingLabels[mission.setting]} · 목적: {goalLabels[mission.speechGoal]} | learner-text-candidate | long-or-dense |
| src/features/report/LearningReport.tsx:62:21 | text | 처음 판단 | heading | repeated-text |
| src/features/report/LearningReport.tsx:71:33 | text | {firstFit ? fitLabels[firstFit] : "기록 없음"} | learner-text-candidate | — |
| src/features/report/LearningReport.tsx:72:62 | text | 기록 없음 | learner-text-candidate | — |
| src/features/report/LearningReport.tsx:80:21 | text | 근거 | heading | — |
| src/features/report/LearningReport.tsx:89:21 | text | 수정 결과 | heading | — |
| src/features/report/LearningReport.tsx:96:21 | text | 같이 볼 수 있는 다른 표현 | heading | — |
| src/features/report/LearningReport.tsx:108:32 | text | primary | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.tsx:108:72 | text | 인쇄하기 | learner-text-candidate | repeated-text |
| src/features/report/LearningReport.tsx:111:43 | text | 처음부터 다시 하기 | learner-text-candidate | repeated-text |
| src/main.tsx:14:20 | text | root 요소를 찾을 수 없습니다. | feedback-or-error | — |
| src/test/learnerFlow.ts:13:68 | text | { await user.click(screen.getByRole("button", { name: "활동 시작하기" })); } export async function confirmContext( user: UserEvent, missionIndex: number, ): Promise | button-or-action | long-or-dense |
| src/test/learnerFlow.ts:14:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:14:56 | text | 활동 시작하기 | button-or-action | repeated-text |
| src/test/learnerFlow.ts:20:17 | text | { const mission = missions[missionIndex]; await user.click( screen.getByRole("button", { name: relationLabels[mission.relation] }), ); await user.click( screen.getByRole("button", { name: settingLabels[mission.setting] }), ); } export async function chooseGoal( user: UserEvent, missionIndex: number, ): Promise | button-or-action | long-or-dense |
| src/test/learnerFlow.ts:23:23 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:26:23 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:33:17 | text | { await user.click(screen.getByRole("button", { name: "상황에 대어 보기" })); await user.click( screen.getByRole("button", { name: goalLabels[missions[missionIndex].speechGoal] }), ); } export async function chooseCompare( user: UserEvent, missionIndex: number, ): Promise | button-or-action | long-or-dense |
| src/test/learnerFlow.ts:34:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:34:56 | text | 상황에 대어 보기 | button-or-action | repeated-text |
| src/test/learnerFlow.ts:36:23 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:44:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:44:56 | text | 다음 | button-or-action | repeated-text |
| src/test/learnerFlow.ts:47:16 | text | choice.correct, ); if (!correct) throw new Error(`비교 정답 없음: ${mission.id}`); await user.click(screen.getByRole("button", { name: correct.text })); } export async function classifyFits( user: UserEvent, missionIndex: number, ): Promise | button-or-action, feedback-or-error | long-or-dense, technical-or-internal |
| src/test/learnerFlow.ts:49:34 | text | 비교 정답 없음: ${mission.id} | feedback-or-error | repeated-text, technical-or-internal |
| src/test/learnerFlow.ts:50:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:56:17 | text | { await user.click(screen.getByRole("button", { name: "다음" })); const mission = missions[missionIndex]; for (const { expression, fit } of listFocusExpressions(mission, expressions)) { const group = screen.getByRole("group", { name: expression.text }); await user.click(within(group).getByRole("button", { name: fitLabels[fit] })); } } export async function doRepair( user: UserEvent, missionIndex: number, repairOptionIndex = 0, ): Promise | button-or-action | long-or-dense |
| src/test/learnerFlow.ts:57:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:57:56 | text | 다음 | button-or-action | repeated-text |
| src/test/learnerFlow.ts:61:47 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:69:17 | text | { await user.click(screen.getByRole("button", { name: "다음" })); const option = missions[missionIndex].repairOptions[repairOptionIndex]; await user.click(screen.getByRole("button", { name: option.chosenBlock })); } export async function finishMission(user: UserEvent): Promise | button-or-action | long-or-dense |
| src/test/learnerFlow.ts:70:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:70:56 | text | 다음 | button-or-action | repeated-text |
| src/test/learnerFlow.ts:72:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:75:68 | text | { await user.click(screen.getByRole("button", { name: "수정 표현 확인" })); await user.click(screen.getByRole("button", { name: "기록 남기기" })); } export async function completeCurrentMission( user: UserEvent, missionIndex: number, opts: { readonly repairOptionIndex?: number } = {}, ): Promise | button-or-action | long-or-dense, multiple-actions |
| src/test/learnerFlow.ts:76:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:76:56 | text | 수정 표현 확인 | button-or-action | repeated-text |
| src/test/learnerFlow.ts:77:38 | text | button | button-or-action | repeated-text |
| src/test/learnerFlow.ts:77:56 | text | 기록 남기기 | button-or-action | repeated-text |
| src/update/updateHistory.ts:11:8 | text | 첫 화면과 학습 화면을 다시 구성해 목표·진행·선택·피드백·다음 행동이 더 잘 보이게 했어요. | learner-text-candidate | abstract-or-formal |
| src/update/updateHistory.ts:16:8 | text | 교과 검수 승인을 반영했어요. 여섯 미션의 검수 상태가 approved가 되었어요. | learner-text-candidate | — |
| src/update/updateHistory.ts:21:8 | text | 첫 구현: 6개 미션 학습 화면, 순수 판정, 결과 기록, 접근성·개인정보 검사를 만들었어요. | learner-text-candidate | multiple-actions |
| src/update/updateHistory.ts:23:39 | text | 구현 계획 확정 | learner-text-candidate | repeated-text |
| tests/a11y/app.a11y.test.tsx:17:16 | text | { // 컴포넌트만 렌더링하는 테스트 환경에서도 문서 언어를 선언한다. document.documentElement.lang = "ko"; }); async function expectNoSeriousViolations(label: string): Promise | learner-text-candidate | long-or-dense |
| tests/a11y/app.a11y.test.tsx:30:8 | text | [a11y:${label}] | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:46:11 | text | 전 화면 자동 접근성 | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:49:6 | text | 입구·각 학습 단계·결과 화면에서 serious/critical 위반이 0건이다 | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:52:21 | text | ); await expectNoSeriousViolations("입구"); await startActivity(user); for (let index = 0; index | learner-text-candidate | long-or-dense |
| tests/a11y/app.a11y.test.tsx:53:40 | text | 입구 | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:58:42 | text | 상황판 ${index + 1} | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:60:42 | text | 말하기 목적 ${index + 1} | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:62:42 | text | 표현 비교 ${index + 1} | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:64:42 | text | 적합성 판단 ${index + 1} | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:66:42 | text | 수정판 ${index + 1} | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:70:32 | text | heading | heading | repeated-text |
| tests/a11y/app.a11y.test.tsx:71:10 | text | 나의 대화 기록 | learner-text-candidate | repeated-text |
| tests/a11y/app.a11y.test.tsx:73:40 | text | 결과 | learner-text-candidate | — |
| tests/a11y/app.a11y.test.tsx:78:7 | text | 오류 화면도 어린이용 문장과 대체 동작을 제공한다 | feedback-or-error | — |
| tests/assets/visual-system.test.ts:32:11 | text | 생성 자산과 권리 장부 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:33:7 | text | 모든 자산 파일이 권리 장부에 기록되어 있다 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:36:23 | text | ${file} 장부 항목 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:40:7 | text | 장부의 자산 항목이 실제 파일과 1:1 대응한다 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:48:7 | text | 자산은 글자·외부 참조·스크립트 없이 순수 장식이다 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:48:43 | text | { for (const file of assetFiles) { const content = readFileSync(join(generatedDir, file), "utf8"); expect(content, `${file} 텍스트`).not.toMatch(/ | learner-text-candidate | long-or-dense |
| tests/assets/visual-system.test.ts:51:24 | text | ${file} 텍스트 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:53:24 | text | ${file} 링크 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:54:24 | text | ${file} 리소스 참조 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:59:11 | text | 모션 규칙 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:60:7 | text | gi-pulse 맥박과 축소 모션 대체(3px 외곽선)를 선언한다 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:68:7 | text | gi-pulse 클래스는 ActionButton에서만 부여된다 | learner-text-candidate | — |
| tests/assets/visual-system.test.ts:71:41 | text | ActionButton.tsx | learner-text-candidate | — |
| tests/privacy/runtime-boundary.test.tsx:72:11 | text | 개인정보·네트워크 런타임 경계 | learner-text-candidate | — |
| tests/privacy/runtime-boundary.test.tsx:74:6 | text | 전체 학습 흐름(6개 미션)에서 외부 요청과 저장이 0건이다 | learner-text-candidate | — |
| tests/privacy/runtime-boundary.test.tsx:81:32 | text | heading | heading | repeated-text |
| tests/privacy/runtime-boundary.test.tsx:82:10 | text | 나의 대화 기록 | learner-text-candidate | repeated-text |
| tests/release/pages-assets.test.ts:22:11 | text | 빌드 산출물(Pages 하위 경로) | learner-text-candidate | — |
| tests/release/pages-assets.test.ts:23:7 | text | dist/index.html이 생성되고 base 경로로 빌드된다 | learner-text-candidate | — |
| tests/release/pages-assets.test.ts:23:50 | text | { expect(existsSync(indexHtmlPath), "먼저 npm run build를 실행하세요").toBe(true); const html = readFileSync(indexHtmlPath, "utf8"); expect(html).toContain('/honorific-context-switchboard/'); expect(html).toContain(' | learner-text-candidate | long-or-dense |
| tests/release/pages-assets.test.ts:24:40 | text | 먼저 npm run build를 실행하세요 | learner-text-candidate | — |
| tests/release/pages-assets.test.ts:28:29 | text | 말높임 상황 조정실 | learner-text-candidate | repeated-text |
| tests/release/pages-assets.test.ts:31:7 | text | index.html이 참조하는 자산이 모두 존재하고 동일 출처다 | learner-text-candidate | — |
| tests/release/pages-assets.test.ts:45:7 | text | 해시 파일명 자산을 사용하고 favicon을 포함한다 | learner-text-candidate | — |
| tests/release/pages-assets.test.ts:52:7 | text | 산출물에 외부 URL 리소스 참조가 없다(오프라인 친화) | learner-text-candidate | technical-or-internal |
| tests/release/pages-assets.test.ts:63:7 | text | 업데이트 내역 첫 항목이 번들에 포함된다 | learner-text-candidate | — |
| tests/release/pages-assets.test.ts:68:31 | text | 구현 계획 확정 | learner-text-candidate | repeated-text |

## Limitations

- Candidates are triage signals, not an automatic grade-level or readability certification.
- Static scanning can miss runtime-composed text, fetched content, canvas/image text, and some template syntax.
- Every candidate requires rendered-state, target-grade, learning-intent, and curriculum-accuracy review.
- This command reads source files and writes only the optional report path; it never rewrites source files.

## Configuration

- Extensions: `.astro, .cjs, .htm, .html, .js, .jsx, .mjs, .svelte, .ts, .tsx, .vue`
- Excluded directories: `.git, .next, .nuxt, .parcel-cache, .turbo, .vite, build, coverage, dist, node_modules, out, target, vendor`
