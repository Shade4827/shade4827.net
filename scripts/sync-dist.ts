import { access, cp, rm } from 'node:fs/promises'

const source = '.cloudflare/output/v1/workers/default/assets'
const outputRoot = '.cloudflare/output'

async function exists(path: string): Promise<boolean> {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

// The Cloudflare Vite plugin writes the site into Build Output, not dist/.
// wrangler.jsonc still deploys ./dist until Workers Builds uses cf.
export async function syncDistForWrangler(options?: {
  removeBuildOutput?: boolean
}): Promise<void> {
  if (await exists(source)) {
    await rm('dist', { recursive: true, force: true })
    await cp(source, 'dist', { recursive: true })
  } else if (!(await exists('dist'))) {
    throw new Error(`Missing ${source}. Run cf build before copying assets to dist/.`)
  }

  // wrangler deploy and wrangler preview stop when .cloudflare/output/v1 exists.
  if (options?.removeBuildOutput) {
    await rm(outputRoot, { recursive: true, force: true })
  }
}
