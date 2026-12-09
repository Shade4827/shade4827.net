import { defineConfig } from 'cf/config'

// Wrangler の `previews` は空オブジェクトだった。プレビュー専用の vars や
// bindings はなく、プレビューは本番と同じ Worker 設定を使う。
// `domains` の文字列は本番トラフィック専用で、プレビューのアップロードでは適用されない。
export default defineConfig({
  worker: {
    name: 'shade4827-net',
    compatibilityDate: '2026-10-26',
    workersDev: true,
    assets: {
      notFoundHandling: 'single-page-application',
    },
    domains: ['shade4827.net', 'www.shade4827.net'],
  },
})
