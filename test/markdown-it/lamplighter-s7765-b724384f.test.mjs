import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import * as utils from '../../src/common/utils.ts'

describe('utils.unescapeAll (pin)', function () {
  const unescapeAll = utils.unescapeAll

  it('returns strings without a backslash or ampersand unchanged', function () {
    assert.strictEqual(unescapeAll('plain text'), 'plain text')
    assert.strictEqual(unescapeAll(''), '')
  })

  it('decodes backslash escapes', function () {
    assert.strictEqual(unescapeAll('a\\*b'), 'a*b')
    assert.strictEqual(unescapeAll('a\\b'), 'a\\b')
  })

  it('decodes named and numeric entities', function () {
    assert.strictEqual(unescapeAll('&amp;'), '&')
    assert.strictEqual(unescapeAll('&#x41;'), 'A')
    assert.strictEqual(unescapeAll('&#65;'), 'A')
  })

  it('keeps an ampersand that is not a valid entity', function () {
    assert.strictEqual(unescapeAll('a & b'), 'a & b')
    assert.strictEqual(unescapeAll('&nosuchentity;'), '&nosuchentity;')
  })

  it('handles a backslash and an entity together', function () {
    assert.strictEqual(unescapeAll('\\*&amp;'), '*&')
  })
})
