// @vitest-environment node
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

function hook(name: string) {
  const config = JSON.parse(readFileSync('.kiro/hooks/' + name + '.json', 'utf8'))
  expect(config.version).toBe('v1')
  expect(config.hooks[0].name).toBe(name)
  return config.hooks[0]
}

test.each([
  ['format-on-create', 'PostFileCreate'],
  ['format-on-save', 'PostFileSave'],
])('%s formats source and mirrored tests', (name, trigger) => {
  const format = hook(name)
  expect(format.trigger).toBe(trigger)
  expect(format.action).toEqual({ type: 'command', command: 'bun run scripts/format-on-save.ts' })
  const matcher = new RegExp(format.matcher)
  expect('src/pages/todos/hooks/useTodos.ts').toMatch(matcher)
  expect('/workspace/tests/app/router.test.tsx').toMatch(matcher)
  expect('src/index.css').toMatch(matcher)
  expect('tests/kiro/hooks.test.ts').toMatch(matcher)
  expect('.kiro/steering/structure.md').not.toMatch(matcher)
})

test('steering saves run only guide checks', () => {
  const validate = hook('validate-steering')
  expect(validate.trigger).toBe('PostFileSave')
  expect(validate.action).toEqual({
    type: 'command',
    command: 'bun run test:all tests/kiro/steering.test.ts',
  })
  const matcher = new RegExp(validate.matcher)
  expect('/workspace/.kiro/steering/structure.md').toMatch(matcher)
  expect('.kiro/steering/testing.md').toMatch(matcher)
  expect('.kiro/specs/route-recovery/tasks.md').not.toMatch(matcher)
  expect('src/app/router.tsx').not.toMatch(matcher)
})

test('spec task completion runs the full check', () => {
  const task = hook('check-after-task')
  expect(task.trigger).toBe('PostTaskExec')
  expect(task.action).toEqual({ type: 'command', command: 'bun run check' })
})
