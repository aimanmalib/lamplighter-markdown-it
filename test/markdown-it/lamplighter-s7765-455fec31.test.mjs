import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

describe('MarkdownIt#normalizeLink hostname recoding (pin)', function () {
  const md = markdownit()

  it('punycodes the hostname for a known protocol', function () {
    assert.strictEqual(md.normalizeLink('http://пример.рф/'), 'http://xn--e1afmkfd.xn--p1ai/')
    assert.strictEqual(md.normalizeLink('https://пример.рф/a'), 'https://xn--e1afmkfd.xn--p1ai/a')
    assert.strictEqual(md.normalizeLink('mailto:user@пример.рф'), 'mailto:user@xn--e1afmkfd.xn--p1ai')
  })

  it('punycodes the hostname when there is no protocol', function () {
    assert.strictEqual(md.normalizeLink('//пример.рф/'), '//xn--e1afmkfd.xn--p1ai/')
  })

  it('does not punycode the hostname for an unknown protocol, only percent-encodes it', function () {
    assert.strictEqual(
      md.normalizeLink('foo://пример.рф/'),
      'foo://%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D1%80.%D1%80%D1%84/'
    )
    assert.strictEqual(md.normalizeLink('skype:пример'), 'skype:%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D1%80')
  })

  it('leaves ASCII hostnames unchanged', function () {
    assert.strictEqual(md.normalizeLink('http://example.com/'), 'http://example.com/')
  })
})
