# shade4827.net

Vite+ の Vue SPA を、Cloudflare Workers の静的アセットとして配信しています。設定は `cloudflare.config.ts` です。

## コマンド

```sh
pnpm install
pnpm dev
pnpm build
pnpm exec cf deploy --dry-run
```

`pnpm dev` は `cf dev`、`pnpm build` は型チェックと `cf build` です。`cf build` は Vite+ のビルドを実行し、Build Output を `.cloudflare/output/v1/` に書き出します。続けてその静的ファイルを `dist/` へコピーします。`pnpm build -- --mode <mode>` の追加引数は `cf build` に渡します。Workers Builds（`WORKERS_CI=1`）では、検証が終わったあと `.cloudflare/output` を削除します。残っていると `wrangler preview` と `wrangler deploy` が別の設定を読むとして停止するためです。`wrangler.jsonc` の `assets.directory` は `dist/` を参照します。`pnpm preview` はビルド済みファイルのローカルプレビューです。

本番への反映は `pnpm deploy`（`cf deploy`）です。初回は `cf auth login` が必要です。ブランチのプレビューは `pnpm preview:deploy`（`cf previews deploy`）です。

## Workers Builds

Git 連携のビルド設定は Cloudflare ダッシュボードにあり、このリポジトリからは変更できません。Workers & Pages で Worker `shade4827-net` を開き、Settings > Build を次のように更新してください。

| 設定               | 変更後                           |
| ------------------ | -------------------------------- |
| ビルドコマンド     | 空、または `pnpm run type-check` |
| デプロイコマンド   | `npx cf deploy`                  |
| プレビューコマンド | `npx cf previews deploy`         |

既定の `npx wrangler deploy` は `npx cf deploy` に、`npx wrangler preview` は `npx cf previews deploy` に置き換えます。ビルドコマンドに `pnpm run build` を残したままデプロイコマンドも `cf deploy` にすると、本番ビルドが 2 回走ります。`cf build` の成果物は本番用なので、プレビューコマンドに `--prebuilt` は付けません。

ダッシュボードを切り替えるまでは `wrangler.jsonc` と `wrangler` 依存を残しています。`npx wrangler deploy` と `npx wrangler preview` は、まだこのファイルを読みます。
