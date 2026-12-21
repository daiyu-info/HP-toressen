# HP-toressen 作業の基本指針

- **一つの作業ごとに「ブランチ → PR → main へマージ」まで完了させる。** 複数の作業をまとめて一つの PR にしない。
- マージ後は次の作業を最新の main から始める。
- main は常に Vercel で公開できる状態に保つ（ビルドが通らない変更をマージしない）。
- コミットメッセージ・PR の説明は日本語で書く。

## 開発

- Next.js（App Router）+ TypeScript。`npm run dev` で確認、`npm run build` が通ることを確かめてから PR を出す。
- ページの見た目は `components/pages/`、動き（状態・入力チェック）は `lib/` に分けている。
