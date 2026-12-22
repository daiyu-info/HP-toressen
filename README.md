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
| `lib/` | 各ページの動き（タブの切り替え、フォームの入力チェック、申込書への自動記入、日程の表示ルール） |
| `data/schedule.ts` | 講習日程と表示の設定 |
| `data/news.ts` | ブログの記事（新しい記事を上に足す） |
| `public/assets/images/` | 写真・ロゴ |
| `public/assets/forms/` | 受講申込書の画像（Web申し込みの受付画面で使う） |
| `public/assets/pdf/` | 受講申込書PDF（玉掛け19H、小型移動式クレーン20H・16H） |

## 講習日程の入れ方

日程は `data/schedule.ts` の1か所で管理しています。ここを直して main にマージすると、トップページとWeb申し込みに反映されます。

```ts
export const SCHEDULE: ScheduleEntry[] = [
  { course: "tama", start: "2027-01-19", end: "2027-01-21", status: "空きあり" },
  // course: "tama"（玉掛け）/ "crane"（小型移動式クレーン）
  // status: "空きあり" / "残りわずか" / "満員"（台帳がつながっていれば普段は「空きあり」のままでよい）
];
```

日本時間の「今日」をもとに、次のことは自動で行われます。

- 開始日が **3か月先まで**（`PUBLISH_MONTHS`）の日程だけ表示する。先の日程は入れておけば、時期が来たら自動で出る
- 予約台帳（`/kanri`）がつながっていれば、Web申し込みの空き状況は申込人数から出す（定員10人、残り3人以下で「残りわずか」）。`status` を「満員」にすると人数に関係なく締め切れる。台帳が読めないときは `status` のまま出す
- 開始日の前日まで、空きがあれば申し込める（開始日からは「受付終了」）。1週間前を過ぎてからの申し込みは、振込期限を「お申し込み後、なるべく早く」と案内する
- 最終日を過ぎた日程は表示しない（消さなくてよい）
- 表示できる日程がないコースは「日程調整中」の表示にする（札をグレーに、申し込みボタンを出さない）
- 臨時に全コースを「日程調整中」にしたいときは `FORCE_MITEI = true`

## ページ

| アドレス | ページ | 見た目 | 動き |
|---|---|---|---|
| `/` | トップページ | `HomePage.tsx` | `lib/home.ts` |
| `/teacher` | 講師紹介 | `TeacherPage.tsx` | － |
| `/blog` | ブログの一覧 | `NewsListPage.tsx` | － |
| `/blog/◯◯` | ブログの記事 | `NewsPostPage.tsx` | － |
| `/gaikoku` | 外国籍の方へ | `GaikokuPage.tsx` | － |
| `/moushikomi` | 受講申込書（紙で申し込む方向け・PDFが開きます） | `MoushikomiPage.tsx` | － |
| `/joseikin` | 助成金について | `JoseikinPage.tsx` | － |
| `/toiawase` | お問い合わせ | `ToiawasePage.tsx` | `lib/toiawase.ts` |
| `/yoyaku` | Web申し込み（日程選択 → 入力 → 受付・振込案内） | `YoyakuPage.tsx` | `lib/yoyaku.ts`, `lib/fillForm.ts` |
| `/kanri` | 予約台帳（事務所の方専用・ログインが必要。検索には出さない） | `app/kanri/` | `lib/kanri/` |

確認用のアドレス：

- `/?mitei=true`、`/yoyaku?mitei=true`：全コース「日程調整中」の表示
- `/?today=2027-03-01`、`/yoyaku?today=2027-03-01`：その日に開いたときの日程の出方
- `/toiawase?kind=求人応募`：求人応募を選んだ状態
- `/yoyaku?start=2`・`3`・`4`：Web申し込みを途中の画面から（4 は小型移動式クレーン16Hの受付画面）

※ お問い合わせはまだ見本です。入力した内容はどこにも送られません。

※ Web申し込みは、`data/yoyaku.ts` の `ACCEPT_WEB` が `true` で、予約台帳のデータベースがつながっているときだけ本当に受け付けます（いまは `false` で見本のまま）。
受け付けると予約台帳に「Webで申し込み・申込書あり」で入り、管理画面で名前を押すと、申込書の PDF（保存した入力内容から開くたびに作る）・証明写真・修了証などの写しを開けます。
確認用の `?start=` `?today=` `?mitei=` を付けたときは、いつも見本のままです。
いたずら対策（`lib/antispam.ts`）：人には見えない入力欄、入力画面を開いてから8秒未満の送信は受け付けない、同じ IP アドレスから1時間に10件・1日に30件まで、同じ日程に同じ電話番号は1件まで。

※ 個人情報保護方針（`/privacy`）は下書きです。`data/privacy.ts` の制定日を公開する日にして `PRIVACY_READY` を `true` にすると公開され、フッターのリンク・Web申し込みの同意欄・お問い合わせフォームの同意欄のリンクも出ます。それまでは `/privacy?preview=1` でだけ見られます（検索には出しません）。Web申し込みは `PRIVACY_READY` が `true` でないと受け付けません。

## 予約台帳（管理画面）の設定

Vercel の設定画面（Settings → Environment Variables）に入れます。値はチャットやファイルに書かないでください。

| 名前 | 内容 |
|---|---|
| `DATABASE_URL` | 予約台帳のデータベース。Vercel の Storage から Neon をつなぐと自動で入る |
| `ADMIN_PASSWORD` | 管理画面のパスワード。変えると、ログインしている人はすべてログアウトになる |

台帳には `data/schedule.ts` の日程のうち、最終日を過ぎていないものがすべて出ます（Web の3か月の制限とは別）。定員は10人で、席に1〜10の番号を振ってデータベースで重ならないようにしているため、同時に押さえても超えません。`/kanri?today=2027-01-14` で、その日に開いたときの締切の判定を確認できます。

手元で試すときは、`DATABASE_URL=postgres://… ADMIN_PASSWORD=… npm run dev` のように付けて動かします。

## これまでの経緯

以前は Claude のデザインキャンバス用の形式（`project/*.dc.html`）で作り、Python で静的な HTML に書き出していました。
Next.js に移したときに、見た目・動きは同じまま React のコンポーネントに書き直しています（古いファイルは git の履歴に残っています）。
