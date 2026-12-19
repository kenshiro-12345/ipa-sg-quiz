# 情報セキュリティマネジメント試験 問題集（公開60問＋予想150問＝全210問）

令和5〜8年度の公開問題（60問）および予想問題1〜3（150問）をブラウザで解ける Web アプリです。  
Cloudflare Workers + Workers KV による端末間の進捗自動同期（`/api/sync`）と、コード／JSON ファイルによる手動バックアップに対応しています。

## ディレクトリ構成

- `public/index.html` : 問題集アプリ本体（静的アセット）
- `src/worker.js` : Cloudflare Workers（`/api/sync` で KV へ進捗を保存・取得、それ以外は `ASSETS` を配信）
- `wrangler.jsonc` : Cloudflare Workers 設定（アプリ名 `ipa-sg-quiz`、KV バインディング `SG_SYNC`）

## デプロイ

GitHub（`kenshiro-12345/ipa-sg-quiz`）の `main` ブランチへ push すると、Cloudflare Workers が `npx wrangler deploy` で自動デプロイします。
