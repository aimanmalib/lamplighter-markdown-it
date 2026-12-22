import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HTML_TAG_RE, HTML_OPEN_CLOSE_TAG_RE } from '../../src/common/html_re.ts'

const accepted = ['<a href="x">', '<br/>', '<br />', "<my-tag attr='v' x=y>", '<div\tclass="c">']
const rejected = ['<1a>', '<a/ >']

describe('html_re open_tag (pin)', function () {
  for (const re of [HTML_TAG_RE, HTML_OPEN_CLOSE_TAG_RE]) {
    it(`matches open tags with ${re === HTML_TAG_RE ? 'HTML_TAG_RE' : 'HTML_OPEN_CLOSE_TAG_RE'}`, function () {
      for (const src of accepted) {
        const m = re.exec(src)
        assert.ok(m, `expected match for ${JSON.stringify(src)}`)
        assert.equal(m[0], src)
      }
    })

    it(`rejects invalid tags with ${re === HTML_TAG_RE ? 'HTML_TAG_RE' : 'HTML_OPEN_CLOSE_TAG_RE'}`, function () {
      for (const src of rejected) {
        assert.equal(re.exec(src), null, `expected no match for ${JSON.stringify(src)}`)
      }
    })
  }

  it('keeps the open_tag escapes in the compiled pattern', function () {
    assert.ok(HTML_OPEN_CLOSE_TAG_RE.source.startsWith('^(?:<[A-Za-z][A-Za-z0-9\\-]*(?:'))
    assert.ok(HTML_OPEN_CLOSE_TAG_RE.source.includes('[ \\t\\n\\r]*\\/?>|<\\/[A-Za-z]'))
    assert.ok(HTML_TAG_RE.source.startsWith('^(?:<[A-Za-z][A-Za-z0-9\\-]*(?:'))
  })
})
