# 堺トレーニングセンター 新ホームページ（HP-toressen）

堺トレーニングセンター（運営：株式会社大雄工業）の新しいホームページです。
[Next.js](https://nextjs.org/)（App Router）で作り、Vercel で公開します。

## 動かし方

```bash
npm install
npm run dev      # http://localhost:3000 で確認
```

```bash
npm run build    # 本番用にビルド（Vercel でも同じことをします）
```

## 中身

| フォルダ | 内容 |
|---|---|
| `app/` | ページのアドレスとタイトル（`app/teacher/page.tsx` → `/teacher`）、共通のレイアウトとスタイル（`layout.tsx`, `globals.css`） |
| `components/pages/` | 各ページの見た目 |
| `lib/` | 各ページの動き（タブの切り替え、フォームの入力チェック、申込書への自動記入） |
| `public/assets/images/` | 写真・ロゴ |
| `public/assets/forms/` | 受講申込書の画像（Web申し込みの受付画面で使う） |
| `public/assets/pdf/` | 受講申込書PDF（玉掛け19H、小型移動式クレーン20H・16H） |

## ページ

| アドレス | ページ | 見た目 | 動き |
|---|---|---|---|
| `/` | トップページ | `HomePage.tsx` | `lib/home.ts` |
| `/teacher` | 講師紹介 | `TeacherPage.tsx` | － |
| `/gaikoku` | 外国籍の方へ | `GaikokuPage.tsx` | － |
| `/moushikomi` | 受講申込書（紙で申し込む方向け・PDFが開きます） | `MoushikomiPage.tsx` | － |
| `/joseikin` | 助成金について | `JoseikinPage.tsx` | － |
| `/toiawase` | お問い合わせ | `ToiawasePage.tsx` | `lib/toiawase.ts` |
| `/yoyaku` | Web申し込み（日程選択 → 入力 → 受付・振込案内） | `YoyakuPage.tsx` | `lib/yoyaku.ts`, `lib/fillForm.ts` |

確認用のアドレス：

- `/?mitei=true`、`/yoyaku?mitei=true`：日程が決まっていないときの表示
- `/toiawase?kind=求人応募`：求人応募を選んだ状態
- `/yoyaku?start=2`・`3`・`4`：Web申し込みを途中の画面から（4 は小型移動式クレーン16Hの受付画面）

※ 予約とお問い合わせはまだ見本です。入力した内容はどこにも送られません。

## これまでの経緯

以前は Claude のデザインキャンバス用の形式（`project/*.dc.html`）で作り、Python で静的な HTML に書き出していました。
Next.js に移したときに、見た目・動きは同じまま React のコンポーネントに書き直しています（古いファイルは git の履歴に残っています）。
