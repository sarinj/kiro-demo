// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { expect, test } from 'vitest'
import { parse } from 'yaml'

const root = '.kiro/powers/frontend-quality'
const manifest = JSON.parse(readFileSync(root + '/plugin.json', 'utf8'))
const mcp = JSON.parse(readFileSync(root + '/mcp.json', 'utf8'))

test('the frontend quality package declares matching Agent Plugins schemas', () => {
  const schema = 'https://agent-plugins.org/schemas/1.0.0/'
  expect(manifest.$schema).toBe(schema + 'plugin.schema.json')
  expect(mcp.$schema).toBe(schema + 'mcp.schema.json')
  expect(manifest.name).toBe('frontend-quality')
  expect(manifest.version).toMatch(/^\d+\.\d+\.\d+$/)
  expect(manifest.author.name).toBeTruthy()
  expect(manifest.description).toBeTruthy()
})

test.each([
  ['audit-accessibility', 'keyboard audit'],
  ['check-responsive-layout', 'mobile overflow'],
  ['review-react-performance', 'react performance'],
  ['verify-browser-flow', 'playwright smoke test'],
  ['review-ui-quality', 'frontend quality'],
])('%s has a trigger, instructions and portable references', (name, keyword) => {
  expect(manifest.keywords).toContain(keyword)
  const directory = resolve(root, 'skills', name)
  const text = readFileSync(resolve(directory, 'SKILL.md'), 'utf8')
  const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)
  expect(header).toBeTruthy()
  const metadata = parse(header![1])
  expect(metadata.name).toBe(name)
  expect(metadata.description).toMatch(/\S/)
  expect(text.slice(header![0].length)).toMatch(/\S/)
  for (const [, link] of text.matchAll(/\]\((references\/[^)]+)\)/g)) {
    const path = resolve(directory, link)
    expect(path.startsWith(directory + sep)).toBe(true)
    expect(existsSync(path), link).toBe(true)
  }
})

test('Playwright runs in a disposable Chrome profile with local origins', () => {
  expect(Object.keys(mcp.mcpServers)).toEqual(['playwright'])
  expect(mcp.mcpServers.playwright).toEqual({
    type: 'stdio',
    command: 'npx',
    args: [
      '-y',
      expect.stringMatching(/^@playwright\/mcp@\d+\.\d+\.\d+$/),
      '--browser',
      'chrome',
      '--headless',
      '--isolated',
      '--block-service-workers',
      '--allowed-origins',
      'http://localhost:5173;http://127.0.0.1:5173',
    ],
  })
})
