import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import * as utils from '../../src/common/utils.ts'

describe('utils.unescapeMd (pin)', function () {
  const unescapeMd = utils.unescapeMd

  it('returns strings without a backslash unchanged', function () {
    assert.strictEqual(unescapeMd('abc'), 'abc')
    assert.strictEqual(unescapeMd(''), '')
  })

  it('decodes backslash-escaped punctuation', function () {
    assert.strictEqual(unescapeMd('a\\*b'), 'a*b')
    assert.strictEqual(unescapeMd('\\[x\\]'), '[x]')
    assert.strictEqual(unescapeMd('a\\\\b'), 'a\\b')
  })

  it('keeps a backslash before non-punctuation', function () {
    assert.strictEqual(unescapeMd('a\\b'), 'a\\b')
    assert.strictEqual(unescapeMd('\\'), '\\')
  })
})
