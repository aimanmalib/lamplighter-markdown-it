import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import backtick from '../../src/rules_inline/backticks.ts'

function run (src) {
  const tokens = []
  const state = {
    src,
    pos: 0,
    posMax: src.length,
    pending: '',
    backticks: {},
    backticksScanned: false,
    push (type, tag, nesting) {
      const token = { type, tag, nesting, markup: '', content: '' }
      tokens.push(token)
      return token
    }
  }
  const ok = backtick(state, false)
  return { ok, tokens, pos: state.pos, pending: state.pending }
}

describe('rules_inline backticks newline handling (pin)', function () {
  it('replaces a newline inside inline code with a space', function () {
    const r = run('`foo\nbar`')
    assert.strictEqual(r.ok, true)
    assert.strictEqual(r.tokens.length, 1)
    assert.strictEqual(r.tokens[0].type, 'code_inline')
    assert.strictEqual(r.tokens[0].tag, 'code')
    assert.strictEqual(r.tokens[0].nesting, 0)
    assert.strictEqual(r.tokens[0].markup, '`')
    assert.strictEqual(r.tokens[0].content, 'foo bar')
    assert.strictEqual(r.pos, 9)
    assert.strictEqual(r.pending, '')
  })

  it('replaces every newline, then strips one space from each side', function () {
    const r = run('`` \na\n ``')
    assert.strictEqual(r.tokens[0].markup, '``')
    assert.strictEqual(r.tokens[0].content, ' a ')
  })

  it('replaces each of several consecutive newlines', function () {
    assert.strictEqual(run('`a\n\n\nb`').tokens[0].content, 'a   b')
    assert.strictEqual(run('`\n\na\n\n`').tokens[0].content, ' a ')
  })

  it('keeps content of only newlines as spaces without stripping', function () {
    assert.strictEqual(run('`\n\n`').tokens[0].content, '  ')
  })
})
