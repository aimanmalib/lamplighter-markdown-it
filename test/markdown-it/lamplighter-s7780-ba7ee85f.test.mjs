import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HTML_TAG_RE } from '../../src/common/html_re.ts'

describe('html_re cdata (pin)', function () {
  it('HTML_TAG_RE matches a whole CDATA section', function () {
    for (const s of ['<![CDATA[foo]]>', '<![CDATA[]]>', '<![CDATA[a\nb]]>', '<![CDATA[a]]b]]>']) {
      const m = HTML_TAG_RE.exec(s)
      assert.ok(m, s)
      assert.equal(m[0], s)
    }
  })

  it('CDATA match is lazy and stops at the first ]]>', function () {
    assert.equal(HTML_TAG_RE.exec('<![CDATA[a]]>b]]>')[0], '<![CDATA[a]]>')
    assert.equal(HTML_TAG_RE.exec('<![CDATA[x]]><![CDATA[y]]>')[0], '<![CDATA[x]]>')
  })

  it('rejects malformed CDATA', function () {
    for (const s of ['<![CDATAx', '<![CDATAx]]>', '<![CDATA[foo', '<![CDATA[foo]>', '<![cdata[foo]]>', ' <![CDATA[a]]>']) {
      assert.equal(HTML_TAG_RE.test(s), false, s)
    }
  })

  it('regex source ends with the cdata alternative unchanged', function () {
    const cdata = '<!\\[CDATA\\[[\\s\\S]*?\\]\\]>'
    assert.ok(HTML_TAG_RE.source.endsWith('|' + cdata + ')'))
  })
})
