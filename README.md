# AtCoder / 競技プログラミング練習環境

競技プログラミングの問題を効率的に解くためのTypeScript環境です。

## 🚀 セットアップ

```bash
# bunを使う場合
bun install

# npmを使う場合
npm install
```

## 📝 使い方

### 1. 問題を解く

1. `index.ts` に解答コードを書く
2. `input.txt` にテスト入力を書く
3. 実行してテストする

```bash
# bunを使う場合
bun run sub

# npmを使う場合
npm run sub
```

### 2. 次の問題へ移る

現在の解答を保存して、新しい問題用のテンプレートを生成：

```bash
# bunを使う場合
bun run next

# npmを使う場合
npm run next
```

これにより：
- 現在の `index.ts` と `input.txt` が `archives/YYYY-MM-DD_HH-mm-ss/` に保存される
- 新しいテンプレートの `index.ts` と `input.txt` が生成される

### 3. アーカイブの削除

保存した過去の解答をすべて削除：

```bash
# bunを使う場合
bun run clean

# npmを使う場合
npm run clean
```

## 📁 ディレクトリ構造

```
.
├── index.ts        # 現在の問題の解答コード
├── input.txt       # 現在の問題のテスト入力
├── scripts/        # ヘルパースクリプト
│   └── next.js     # ファイル管理スクリプト
└── archives/       # 過去の解答（自動生成）
    └── YYYY-MM-DD_HH-mm-ss/
        ├── index.ts
        └── input.txt
```

## 🛠️ 利用可能なコマンド

| コマンド | 説明 |
|---------|------|
| `bun run sub` / `npm run sub` | 現在のコードを実行 |
| `bun run next` / `npm run next` | 解答を保存して次の問題へ |
| `bun run clean` / `npm run clean` | アーカイブを削除 |

## 💡 Tips

### よく使う入力処理パターン

```typescript
// 1行の数値
const n = Number(lines[0]);

// 1行の複数の数値
const [a, b, c] = lines[0].split(' ').map(Number);

// 複数行の処理
for (let i = 1; i <= n; i++) {
  const values = lines[i].split(' ').map(Number);
  // 処理
}

// 2次元配列
const grid = lines.slice(1).map(line => line.split(''));
```

### デバッグ

```typescript
// デバッグ出力（提出時は削除）
console.error('Debug:', variable);
```

## 📚 リンク

- [AtCoder](https://atcoder.jp/)
- [Bun Documentation](https://bun.sh)
- [TypeScript Documentation](https://www.typescriptlang.org/)
# kyo-puro
