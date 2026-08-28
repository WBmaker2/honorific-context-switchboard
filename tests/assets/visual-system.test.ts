import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const generatedDir = join(process.cwd(), "src/assets/generated");
const ledger = readFileSync(
  join(process.cwd(), "docs/image-rights-ledger.md"),
  "utf8",
);
const motionCss = readFileSync(
  join(process.cwd(), "src/styles/motion.css"),
  "utf8",
);
const assetFiles = readdirSync(generatedDir).filter((file) =>
  file.endsWith(".svg"),
);

function listTsxFiles(dir: string): string[] {
  const entries = readdirSync(dir);
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...listTsxFiles(full));
    } else if (entry.endsWith(".tsx")) {
      files.push(full);
    }
  }
  return files;
}

describe("생성 자산과 권리 장부", () => {
  it("모든 자산 파일이 권리 장부에 기록되어 있다", () => {
    expect(assetFiles.length).toBeGreaterThanOrEqual(7);
    for (const file of assetFiles) {
      expect(ledger, `${file} 장부 항목`).toContain(file);
    }
  });

  it("장부의 자산 항목이 실제 파일과 1:1 대응한다", () => {
    const ledgerFiles = [
      ...ledger.matchAll(/src\/assets\/generated\/([a-z0-9-]+\.svg)/g),
    ].map((match) => match[1]);
    expect(new Set(ledgerFiles)).toEqual(new Set(assetFiles));
    expect(ledgerFiles.length).toBe(assetFiles.length);
  });

  it("자산은 글자·외부 참조·스크립트 없이 순수 장식이다", () => {
    for (const file of assetFiles) {
      const content = readFileSync(join(generatedDir, file), "utf8");
      expect(content, `${file} 텍스트`).not.toMatch(/<text/i);
      // xmlns 네임스페이스 선언은 외부 참조가 아니므로 제외하고 링크·리소스만 본다.
      expect(content, `${file} 링크`).not.toMatch(/<(a|use|image|script)/i);
      expect(content, `${file} 리소스 참조`).not.toMatch(/url\(|xlink:href| src=/i);
    }
  });
});

describe("모션 규칙", () => {
  it("gi-pulse 맥박과 축소 모션 대체(3px 외곽선)를 선언한다", () => {
    expect(motionCss).toContain("@keyframes gi-pulse");
    expect(motionCss).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(motionCss).toContain("animation: none");
    expect(motionCss).toContain("outline: 3px solid");
    expect(motionCss).toContain(".force-reduced-motion");
  });

  it("gi-pulse 클래스는 ActionButton에서만 부여된다", () => {
    const srcDir = join(process.cwd(), "src");
    const offenders = listTsxFiles(srcDir)
      .filter((file) => !file.endsWith("ActionButton.tsx"))
      .filter((file) => !file.endsWith(".test.tsx"))
      .filter((file) => readFileSync(file, "utf8").includes("gi-pulse"));
    expect(offenders).toEqual([]);
  });
});
