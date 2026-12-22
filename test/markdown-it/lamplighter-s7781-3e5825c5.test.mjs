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
    assert.strictEqual(run('a\0b\0\0c'), 'a\uFFFDb\uFFFD\uFFFDc')
    assert.strictEqual(run('\0'), '\uFFFD')
  })

  it('leaves input without NUL or CR unchanged', function () {
    assert.strictEqual(run('abc\ndef'), 'abc\ndef')
    assert.strictEqual(run(''), '')
  })

  it('applies both newline and NUL normalization', function () {
    assert.strictEqual(run('a\r\nb\0c\rd\0'), 'a\nb\uFFFDc\nd\uFFFD')
  })
})
