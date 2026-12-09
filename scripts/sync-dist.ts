import { cp, rm } from 'node:fs/promises'

// The Cloudflare Vite plugin writes the site into Build Output, not dist/.
// wrangler.jsonc still deploys ./dist for Workers Builds until that command is cf.
const source = '.cloudflare/output/v1/workers/default/assets'

await rm('dist', { recursive: true, force: true })
await cp(source, 'dist', { recursive: true })
