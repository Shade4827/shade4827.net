import { spawnSync } from 'node:child_process'

import { syncDistForWrangler } from './sync-dist'

const cfArgs = ['build']

for (let index = 0; index < process.argv.length; index += 1) {
  if (index < 2) continue
  const arg = process.argv[index]
  if (arg === '--') continue
  if (arg === '--mode') {
    const mode = process.argv[index + 1]
    if (mode === undefined || mode.startsWith('-')) {
      throw new Error('cf build --mode requires a value')
    }
    cfArgs.push('--mode', mode)
    index += 1
    continue
  }
  if (arg.startsWith('--mode=')) {
    cfArgs.push(arg)
    continue
  }
  throw new Error(`Unsupported build argument ${arg}. cf build only accepts --mode.`)
}

const result = spawnSync('cf', cfArgs, { stdio: 'inherit' })
if (result.error) {
  console.error(result.error.message)
  process.exit(1)
}
if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

// Workers Builds runs wrangler after the build command. Remove Build Output
// only after cf build has validated it.
await syncDistForWrangler({
  removeBuildOutput: process.env.WORKERS_CI === '1',
})
