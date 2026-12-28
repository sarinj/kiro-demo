// @vitest-environment node
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { matchesGlob } from 'node:path'
import { expect, test } from 'vitest'
import { parse } from 'yaml'

const steering = '.kiro/steering'
const sources = ['src', 'tests', 'scripts'].flatMap((dir) =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' }).map((file) => dir + '/' + file),
)

const guides = readdirSync(steering)
  .filter((name) => name.endsWith('.md'))
  .map((file) => {
    const text = readFileSync(steering + '/' + file, 'utf8')
    const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)
    const metadata = header ? parse(header[1]) : {}

    return { file, metadata, text }
  })

test.each(guides)(
  '$file has valid inclusion settings and live references',
  ({ metadata, text }) => {
    expect(['always', 'fileMatch', 'auto', 'manual']).toContain(metadata.inclusion)
    for (const [, path] of text.matchAll(/#\[\[file:([^\]]+)\]\]/g)) {
      expect(existsSync(path), path).toBe(true)
    }
  },
)

test.each(guides.filter(({ metadata }) => metadata.inclusion === 'auto'))(
  '$file describes when to load it',
  ({ metadata }) => {
    expect(metadata.name).toBeTruthy()
    expect(metadata.description).toBeTruthy()
  },
)

test.each(guides.filter(({ metadata }) => metadata.inclusion === 'fileMatch'))(
  '$file matches project files',
  ({ metadata }) => {
    const patterns = [metadata.fileMatchPattern].flat()
    expect(patterns.length).toBeGreaterThan(0)
    for (const pattern of patterns) {
      expect(
        sources.some((path) => matchesGlob(path, pattern)),
        pattern,
      ).toBe(true)
    }
  },
)
