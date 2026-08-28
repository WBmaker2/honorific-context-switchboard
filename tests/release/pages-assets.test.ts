import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// 이 테스트는 npm run build 이후 npm run test:release로 실행한다.
const distDir = join(process.cwd(), "dist");
const indexHtmlPath = join(distDir, "index.html");

function listFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...listFiles(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

describe("빌드 산출물(Pages 하위 경로)", () => {
  it("dist/index.html이 생성되고 base 경로로 빌드된다", () => {
    expect(existsSync(indexHtmlPath), "먼저 npm run build를 실행하세요").toBe(true);
    const html = readFileSync(indexHtmlPath, "utf8");
    expect(html).toContain('/honorific-context-switchboard/');
    expect(html).toContain('<html lang="ko">');
    expect(html).toContain("말높임 상황 조정실");
  });

  it("index.html이 참조하는 자산이 모두 존재하고 동일 출처다", () => {
    const html = readFileSync(indexHtmlPath, "utf8");
    const base = "/honorific-context-switchboard/";
    const refs = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(
      (match) => match[1],
    );
    expect(refs.length).toBeGreaterThan(0);
    for (const ref of refs) {
      expect(ref.startsWith(base), ref).toBe(true);
      const relativeRef = ref.slice(base.length);
      expect(existsSync(join(distDir, relativeRef)), ref).toBe(true);
    }
  });

  it("해시 파일명 자산을 사용하고 favicon을 포함한다", () => {
    const files = listFiles(distDir).map((file) => file.replace(distDir, ""));
    expect(files.some((file) => /assets\/.+-.+\.js$/.test(file))).toBe(true);
    expect(files.some((file) => /assets\/.+-.+\.css$/.test(file))).toBe(true);
    expect(files.some((file) => file.endsWith("favicon.svg"))).toBe(true);
  });

  it("산출물에 외부 URL 리소스 참조가 없다(오프라인 친화)", () => {
    const html = readFileSync(indexHtmlPath, "utf8");
    expect(html).not.toMatch(/(?:src|href)="https?:\/\//);
    for (const file of listFiles(distDir)) {
      if (file.endsWith(".css")) {
        const css = readFileSync(file, "utf8");
        expect(css, file).not.toMatch(/url\(\s*["']?https?:/);
      }
    }
  });

  it("업데이트 내역 첫 항목이 번들에 포함된다", () => {
    const bundle = listFiles(distDir)
      .filter((file) => file.endsWith(".js"))
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    expect(bundle).toContain("구현 계획 확정");
  });
});
