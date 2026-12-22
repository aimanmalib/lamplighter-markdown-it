import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { escapeRE } from '../../src/common/utils.ts'

describe('escapeRE (pin)', function () {
  it('prefixes each metacharacter with a single backslash', function () {
    assert.equal(escapeRE('a.b*c'), 'a\\.b\\*c')
    assert.equal(escapeRE('[x](y)'), '\\[x\\]\\(y\\)')
    assert.equal(escapeRE('a\\b'), 'a\\\\b')
    assert.equal(escapeRE('^$|{}?+-'), '\\^\\$\\|\\{\\}\\?\\+\\-')
  })

  it('leaves plain strings unchanged', function () {
    assert.equal(escapeRE('abc'), 'abc')
    assert.equal(escapeRE(''), '')
  })

  it('does not treat $& literally', function () {
    assert.equal(escapeRE('$&'), '\\$&')
    assert.equal(escapeRE('.').length, 2)
  })

  it('produces a pattern that matches the original string', function () {
    for (const s of ['a.b*c', '[x](y)', 'a\\b', '^$|{}?+-', 'abc']) {
      const re = new RegExp('^' + escapeRE(s) + '$')
      assert.ok(re.test(s), s)
      assert.ok(new RegExp(escapeRE(s)).test(s), s)
    }
    assert.equal(new RegExp(escapeRE('a.b')).test('axb'), false)
  })
})
