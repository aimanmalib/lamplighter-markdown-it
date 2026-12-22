import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import normalize from '../../src/rules_core/normalize.ts'

function run (src) {
  const state = { src }
  normalize(state)
  return state.src
}

describe('rules_core normalize (pin)', function () {
  it('replaces every NUL character with U+FFFD', function () {
    assert.strictEqual(run('a\0b\0'), 'a\uFFFDb\uFFFD')
    assert.strictEqual(run('\0'), '\uFFFD')
  })

  it('leaves a source without NUL or CR unchanged', function () {
    assert.strictEqual(run('abc'), 'abc')
    assert.strictEqual(run(''), '')
  })

  it('normalizes both line endings and NUL characters', function () {
    assert.strictEqual(run('a\r\nb\0c\rd'), 'a\nb\uFFFDc\nd')
  })
})
