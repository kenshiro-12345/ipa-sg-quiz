# 情報セキュリティマネジメント試験 公開問題集（令和5〜8年度・全60問）

令和5年度〜令和8年度の公開問題（全60問：科目A 48問・科目B 12問）をブラウザで解ける静的 Web アプリです。

## 公開手順（無料）

### 方法1：Cloudflare Pages にドラッグ＆ドロップ（最速）
1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/) に `dmpj.jp@gmail.com` でログイン
2. 左メニュー **Workers & Pages** → **作成** → **Pages** タブ → **アセットをアップロード**
3. プロジェクト名（例：`sg-workbook`）を入力し、このフォルダ（`sg-workbook`）をドラッグ＆ドロップ
4. **サイトをデプロイ** で完了（`https://sg-workbook.pages.dev` などの URL が発行されます）

### 方法2：GitHub（非公開リポジトリ）＋ Cloudflare Pages 連携（更新が楽）
1. GitHub（`kenshiro-12345`）で新しい **Private** リポジトリ（例：`sg-workbook`）を作成
2. ターミナルでこのフォルダに移動し、以下を実行：
   ```bash
   git init
   git add index.html README.md
   git commit -m "Add SG workbook (R5-R8, 60 questions)"
   git branch -M main
   git remote add origin https://github.com/kenshiro-12345/sg-workbook.git
   git push -u origin main
   ```
3. Cloudflare ダッシュボード → **Workers & Pages** → **作成** → **Pages** → **Git に接続**
4. `kenshiro-12345/sg-workbook` を選択し、ビルドコマンドは**空欄**、出力ディレクトリは `/`（空欄のまま）でデプロイ

> 個人専用にしたい場合は、デプロイ後の Cloudflare Pages プロジェクト画面 → **設定** → **アクセス制御** から Cloudflare Access（無料枠あり）を有効にし、自分のメールアドレスのみ許可できます。
