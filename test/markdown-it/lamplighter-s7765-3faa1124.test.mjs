import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import MarkdownIt from '../../src/markdownit.ts'

describe('MarkdownIt.normalizeLinkText (pin)', function () {
  const md = new MarkdownIt()

  it('decodes punycode hostnames for known protocols', function () {
    assert.strictEqual(md.normalizeLinkText('http://xn--n3h.com/'), 'http://\u2603.com/')
    assert.strictEqual(md.normalizeLinkText('https://xn--n3h.com/'), 'https://\u2603.com/')
    assert.strictEqual(md.normalizeLinkText('mailto:user@xn--n3h.com'), 'mailto:user@\u2603.com')
  })

  it('decodes punycode hostnames when there is no protocol', function () {
    assert.strictEqual(md.normalizeLinkText('//xn--n3h.com/'), '//\u2603.com/')
  })

  it('leaves hostnames encoded for unknown protocols', function () {
    assert.strictEqual(md.normalizeLinkText('foo://xn--n3h.com/'), 'foo://xn--n3h.com/')
    assert.strictEqual(md.normalizeLinkText('skype:xn--n3h'), 'skype:xn--n3h')
  })

  it('handles urls without a hostname', function () {
    assert.strictEqual(md.normalizeLinkText('/path%20x'), '/path x')
  })
})
