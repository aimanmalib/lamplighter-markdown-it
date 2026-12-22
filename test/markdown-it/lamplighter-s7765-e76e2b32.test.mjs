import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import normalize from '../../src/rules_core/normalize.ts'

function run (src) {
  const state = { src }
  normalize(state)
  return state.src
}

describe('rules_core normalize (pin)', function () {
  it('converts CRLF and lone CR to LF', function () {
    assert.strictEqual(run('a\r\nb\rc\nd'), 'a\nb\nc\nd')
    assert.strictEqual(run('\r'), '\n')
    assert.strictEqual(run('\r\r\n'), '\n\n')
  })

  it('replaces NULL characters with U+FFFD', function () {
    assert.strictEqual(run('a\0b\0'), 'a\uFFFDb\uFFFD')
  })

  it('handles CR and NULL together', function () {
    assert.strictEqual(run('x\r\n\0'), 'x\n\uFFFD')
  })

  it('leaves sources without CR or NULL unchanged', function () {
    assert.strictEqual(run('plain\ntext'), 'plain\ntext')
    assert.strictEqual(run(''), '')
  })
})
