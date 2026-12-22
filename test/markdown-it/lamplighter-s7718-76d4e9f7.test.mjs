import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import punycode from 'punycode.js'
import MarkdownIt from '../../src/markdownit.ts'

describe('MarkdownIt#normalizeLinkText punycode handling (pin)', function () {
  it('decodes punycode hostnames to unicode', function () {
    const md = new MarkdownIt()
    assert.strictEqual(md.normalizeLinkText('http://xn--n3h.com/'), 'http://☃.com/')
  })

  it('silently swallows punycode.toUnicode errors and keeps the hostname', function () {
    const md = new MarkdownIt()
    const original = punycode.toUnicode
    let calls = 0
    punycode.toUnicode = function () {
      calls++
      throw new RangeError('Invalid input')
    }
    try {
      let result
      assert.doesNotThrow(function () {
        result = md.normalizeLinkText('http://xn--n3h.com/')
      })
      assert.strictEqual(calls, 1)
      assert.strictEqual(typeof result, 'string')
      assert.strictEqual(result, 'http://xn--n3h.com/')
    } finally {
      punycode.toUnicode = original
    }
  })
})
