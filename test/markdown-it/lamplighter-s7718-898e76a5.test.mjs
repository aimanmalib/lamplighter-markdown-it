import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import punycode from 'punycode.js'
import markdownit from '../../src/index.ts'

describe('MarkdownIt#normalizeLink punycode handling (pin)', function () {
  it('encodes non-ASCII hostnames with punycode', function () {
    const md = markdownit()
    assert.strictEqual(md.normalizeLink('http://пример.рф/'), 'http://xn--e1afmkfd.xn--p1ai/')
  })

  it('silently swallows punycode.toASCII errors and keeps the hostname', function () {
    const md = markdownit()
    const original = punycode.toASCII
    let calls = 0
    punycode.toASCII = function () {
      calls++
      throw new RangeError('Overflow: input needs wider integers to process')
    }
    try {
      let result
      assert.doesNotThrow(function () {
        result = md.normalizeLink('http://пример.рф/')
      })
      assert.strictEqual(calls, 1)
      assert.strictEqual(typeof result, 'string')
      // hostname is left un-punycoded, then url-encoded by mdurl
      assert.strictEqual(result, 'http://%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D1%80.%D1%80%D1%84/')
    } finally {
      punycode.toASCII = original
    }
  })
})
