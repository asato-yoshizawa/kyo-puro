function getLines(input: string): string[] {
  return input.trim().split("\n");
}
function getStrings(line: string): string[] {
  return line.split(/\s+/);
}
// ある行をnumberとして取得したい場合
// 例: getNumbers(lines[0])
function getNumbers(lines: string[]): number[] {
  return lines.map(Number);
}

// ===== メイン処理 =====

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
