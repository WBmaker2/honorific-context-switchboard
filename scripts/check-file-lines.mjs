import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

// src와 tests(+e2e)의 TS·TSX·CSS 파일은 500줄 미만이어야 한다.
const ROOTS = ["src", "tests", "e2e"];
const EXTENSIONS = new Set([".ts", ".tsx", ".css"]);
const LINE_LIMIT = 500;

const offenders = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full);
    } else if (EXTENSIONS.has(extname(entry))) {
      const lineCount = readFileSync(full, "utf8").split("\n").length;
      if (lineCount >= LINE_LIMIT) {
        offenders.push({ file: relative(process.cwd(), full), lineCount });
      }
    }
  }
}

for (const root of ROOTS) {
  if (existsSync(root)) {
    walk(root);
  }
}

if (offenders.length > 0) {
  console.error(`파일 줄 수 한도(${LINE_LIMIT}줄 미만) 위반:`);
  for (const offender of offenders) {
    console.error(`- ${offender.file}: ${offender.lineCount}줄`);
  }
  process.exit(1);
}

console.log(`모든 TS·TSX·CSS 파일이 ${LINE_LIMIT}줄 미만입니다.`);
