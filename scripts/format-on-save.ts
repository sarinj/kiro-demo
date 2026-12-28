import { spawnSync } from 'node:child_process'
import { readFileSync, realpathSync } from 'node:fs'
import { relative, resolve } from 'node:path'

const input = process.stdin.isTTY ? '' : readFileSync(0, 'utf8').trim()
const event = input ? JSON.parse(input) : {}
const file =
  event.file_path ??
  event.filePath ??
  event.path ??
  event.tool_input?.path ??
  event.tool_input?.file_path ??
  process.env.KIRO_FILE_PATH ??
  process.env.FILE_PATH

if (typeof file !== 'string' || !file) {
  throw new Error('No saved path in Kiro event. Run bun run format and bun run lint manually.')
}

const path = relative(process.cwd(), realpathSync(file))
if (!/^(?:(?:src|scripts|tests)\/.*\.(?:tsx?|css)|vite\.config\.ts)$/.test(path)) {
  throw new Error('Expected a source file inside the project.')
}

function run(tool: string, args: string[]) {
  const result = spawnSync(resolve('node_modules/.bin', tool), [...args, path], {
    encoding: 'utf8',
  })
  if (result.error) throw result.error
  if (result.status !== 0) {
    console.error(result.stdout, result.stderr)
    process.exit(result.status ?? 1)
  }
}

run('prettier', ['--write'])
if (!path.endsWith('.css')) run('oxlint', ['--deny-warnings'])
