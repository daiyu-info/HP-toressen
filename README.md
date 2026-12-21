# 堺トレーニングセンター 新ホームページ案（HP-toressen）

堺トレーニングセンター（運営：株式会社大雄工業）の新しいホームページのデザイン見本です。
本番は Wix で組み直す前提で、見た目・文章・動き（予約の流れ、フォーム）を確認するためのモックです。

## 中身

| フォルダ | 内容 |
|---|---|
| `project/` | 各ページのデザイン（`.dc.html`）と、キャンバスの配置（`canvas.json`） |
| `src/` | `project/` のページを作るスクリプト |
| `assets/images/` | 写真・ロゴ |
| `assets/forms/` | 受講申込書の画像（プレビュー・自動記入用） |
| `assets/pdf/` | 受講申込書PDF（玉掛け19H、小型移動式クレーン20H・16H） |
| `assets/blob-map.json` | ページ内の画像アドレス（`/_blob/…`）と `assets/` のファイルの対応表 |

## ページ

- `Main` / `Phone`：トップページ（パソコン／スマホ）
- `MainMitei` / `YoyakuMitei`：日程が決まっていないときの表示
- `Yoyaku` 〜 `Yoyaku4`：Web申し込みの流れ（日程選択 → 入力 → 受付・振込案内）
- `Teacher`：講師紹介
- `Gaikoku`：外国籍の方の受講について
- `Moushikomi`：受講申込書（紙で申し込む方向け）
- `Joseikin`：助成金について
- `Toiawase` / `ToiawaseKyujin`：お問い合わせ（求人応募を含む）

各ページは Claude のデザインキャンバス用の形式（dc.html）で、ページ内の画像は `/_blob/…` のアドレスで読み込んでいます。
ブラウザで単体のHTMLとして開いても、そのままでは正しく表示されません。

## ページを作り直す

```bash
cd project
python3 ../src/build.py 6540 10290   # トップ・講師・外国籍・申込書・助成金・お問い合わせ
python3 ../src/yoyaku.py             # 予約画面
```
