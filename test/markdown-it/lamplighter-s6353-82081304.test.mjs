import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { unescapeAll } from '../../src/common/utils.ts'

describe('unescapeAll numeric entity detection (pin)', function () {
  it('decodes decimal entities of up to eight digits', function () {
    assert.equal(unescapeAll('&#65;'), 'A')
    assert.equal(unescapeAll('&#00000065;'), 'A')
  })

  it('sends decimal entities longer than eight digits to the HTML decoder', function () {
    // Not matched by the digital-entity regex, so decodeHTMLStrict yields U+FFFD.
    assert.equal(unescapeAll('&#123456789;'), '\uFFFD')
  })

  it('decodes hex entities case-insensitively', function () {
    assert.equal(unescapeAll('&#x41;'), 'A')
    assert.equal(unescapeAll('&#X41;'), 'A')
  })

  it('leaves invalid numeric codes unchanged', function () {
    assert.equal(unescapeAll('&#0;'), '&#0;')
  })

  it('decodes named entities', function () {
    assert.equal(unescapeAll('&amp;'), '&')
  })
})
