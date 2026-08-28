// 공개 배포 URL의 출시 실측: 제목·favicon·참조 자산·콘솔 오류 0건·375px 화면.
// 사용: node scripts/verify-release.mjs [URL]
import { chromium } from "@playwright/test";

const url =
  process.argv[2] ??
  "https://wbmaker2.github.io/honorific-context-switchboard/";

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 375, height: 812 },
});
const page = await context.newPage();

const consoleErrors = [];
const failedResponses = [];
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("pageerror", (error) => {
  consoleErrors.push(`pageerror: ${error.message}`);
});
page.on("response", (response) => {
  if (response.status() >= 400) {
    failedResponses.push(`${response.status()} ${response.url()}`);
  }
});

await page.goto(url, { waitUntil: "networkidle" });
const title = await page.title();
const faviconHref = await page.getAttribute('link[rel="icon"]', "href");
const faviconStatus = faviconHref
  ? (await page.request.get(new URL(faviconHref, url).href)).status()
  : 0;

// 실제 학습 흐름 진입 확인
await page.getByRole("button", { name: "활동 시작하기" }).click();
const heading = await page.getByRole("heading", { level: 1 }).textContent();
const overflow375 = await page.evaluate(
  () =>
    document.documentElement.scrollWidth -
    document.documentElement.clientWidth,
);
await page.screenshot({
  path: "docs/qa/release-mobile-375.png",
  fullPage: false,
});

const result = {
  url,
  title,
  favicon: { href: faviconHref, status: faviconStatus },
  firstMissionHeading: heading,
  overflowAt375: overflow375,
  consoleErrors,
  failedResponses,
};
console.log(JSON.stringify(result, null, 2));
await browser.close();

const ok =
  title.includes("말높임 상황 조정실") &&
  faviconStatus === 200 &&
  heading?.includes("1번 미션") &&
  overflow375 <= 1 &&
  consoleErrors.length === 0 &&
  failedResponses.length === 0;
if (!ok) {
  console.error("출시 실측 실패");
  process.exit(1);
}
console.log("출시 실측 통과");
