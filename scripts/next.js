#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, "..");

// ファイルが存在するかチェック
const indexPath = path.join(rootDir, "index.ts");
const inputPath = path.join(rootDir, "input.txt");

// 現在のindex.tsから便利関数部分を抽出する関数
function extractHelperFunctions(indexPath) {
  if (fs.existsSync(indexPath)) {
    const content = fs.readFileSync(indexPath, "utf8");
    const mainIndex = content.indexOf("// ===== メイン処理 =====");

    if (mainIndex !== -1) {
      // メイン処理より前の部分（便利関数部分）を取得
      return content.substring(0, mainIndex);
    }
  }

  // デフォルトの便利関数
  return `function getLines(input: string): string[] {
  return input.trim().split("\\n");
}
function getStrings(line: string): string[] {
  return line.split(/\\s+/);
}
// ある行をnumberとして取得したい場合
// 例: getNumbers(lines[0])
function getNumbers(lines: string[]): number[] {
  return lines.map(Number);
}

`;
}

// アーカイブ前に便利関数部分を保存
const helperFunctions = extractHelperFunctions(indexPath);

// 現在のファイルをアーカイブ
if (fs.existsSync(indexPath) || fs.existsSync(inputPath)) {
  // archivesディレクトリを作成
  const archivesDir = path.join(rootDir, "archives");
  if (!fs.existsSync(archivesDir)) {
    fs.mkdirSync(archivesDir);
  }

  // 次の番号を取得
  const existingDirs = fs
    .readdirSync(archivesDir)
    .filter((name) => /^\d+$/.test(name))
    .map(Number)
    .sort((a, b) => a - b);

  const nextNumber =
    existingDirs.length > 0 ? Math.max(...existingDirs) + 1 : 1;

  // 番号付きディレクトリを作成
  const archiveDir = path.join(archivesDir, String(nextNumber));
  fs.mkdirSync(archiveDir);

  // ファイルを移動
  if (fs.existsSync(indexPath)) {
    fs.renameSync(indexPath, path.join(archiveDir, "index.ts"));
    console.log(
      `✅ Archived index.ts to ${path.relative(rootDir, archiveDir)}/`
    );
  }
  if (fs.existsSync(inputPath)) {
    fs.renameSync(inputPath, path.join(archiveDir, "input.txt"));
    console.log(
      `✅ Archived input.txt to ${path.relative(rootDir, archiveDir)}/`
    );
  }
}

// 新しいテンプレートファイルを作成
const indexTemplate = `${helperFunctions}// ===== メイン処理 =====

function main(_input: string) {
  // 入力の処理
  const lines = getLines(_input);

  // 例: すべての数値を配列で取得
  // const nums = getAllNumbers(_input);

  // 例: 1行目の複数の数値
  // const [n, m] = getNumbers(lines[0]);

  // 例: 2行目以降を数値配列として
  // const values = lines.slice(1).map(line => getNumbers(line));

  // ここに解答を記述

  console.log();
}

// ローカル実行用: bun run sub or npm run sub
import { readFileSync } from "fs";
main(readFileSync("/dev/stdin", "utf8"));
`;

const inputTemplate = ``;

fs.writeFileSync(indexPath, indexTemplate);
fs.writeFileSync(inputPath, inputTemplate);

console.log("✨ Created new template files:");
console.log("   - index.ts (solution file)");
console.log("   - input.txt (test input file)");
console.log("\n📝 Ready for the next problem!");
