// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from 'vitest'
import { parse } from 'yaml'

test.each(['create-page', 'create-component', 'write-tests'])(
  '%s has a discoverable skill and working local links',
  (name) => {
    const dir = '.kiro/skills/' + name
    const text = readFileSync(dir + '/SKILL.md', 'utf8')
    const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)
    expect(header).toBeTruthy()
    const metadata = parse(header![1])
    expect(metadata.name).toBe(name)
    expect(metadata.description).toMatch(/\S/)
    expect(text.slice(header![0].length).trim()).not.toBe('')
    for (const [, link] of text.matchAll(/\]\((\.\.?\/[^)]+)\)/g)) {
      expect(existsSync(resolve(dir, link)), link).toBe(true)
    }
  },
)

test('reviewer has only read tools and resolves its prompt and project context', () => {
  const dir = '.kiro/agents'
  const agent = JSON.parse(readFileSync(dir + '/reviewer.json', 'utf8'))
  expect(agent.name).toBe('reviewer')
  expect(agent.tools).toEqual(['read'])
  expect(agent.includeMcpJson).toBe(false)
  expect(agent.includePowers).toBe(false)
  expect(agent.excludedTools).toEqual(
    expect.arrayContaining(['write', 'shell', '@mcp', 'subagent']),
  )
  for (const capability of ['fs_write', 'shell', 'subagent']) {
    expect(agent.permissions.rules).toContainEqual({ capability, match: ['**'], effect: 'deny' })
  }
  expect(agent.prompt).toMatch(/^file:\/\//)
  expect(readFileSync(resolve(dir, agent.prompt.slice(7)), 'utf8')).toMatch(/\S/)
  expect(agent.resources.length).toBeGreaterThan(0)
  for (const resource of agent.resources) {
    expect(resource).toMatch(/^file:\/\/.kiro\/steering\//)
    expect(existsSync(resource.slice(7)), resource).toBe(true)
  }
})
