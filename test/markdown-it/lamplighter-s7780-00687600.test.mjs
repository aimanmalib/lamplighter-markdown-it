import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HTML_TAG_RE, HTML_OPEN_CLOSE_TAG_RE } from '../../src/common/html_re.ts'

describe('html_re close_tag (pin)', function () {
  it('HTML_OPEN_CLOSE_TAG_RE matches closing tags', function () {
    for (const s of ['</div>', '</my-tag >', '</a\n>', '</h1\t\r\n >', '</A-b9>']) {
      const m = HTML_OPEN_CLOSE_TAG_RE.exec(s)
      assert.ok(m, s)
      assert.equal(m[0], s)
    }
    assert.equal(HTML_OPEN_CLOSE_TAG_RE.exec('</div>tail')[0], '</div>')
  })

  it('HTML_OPEN_CLOSE_TAG_RE rejects invalid closing tags', function () {
    for (const s of ['</1a>', '</>', '<\\/div>', '</div x>', '</-a>', '</a_b>', ' </a>']) {
      assert.equal(HTML_OPEN_CLOSE_TAG_RE.test(s), false, s)
    }
  })

  it('HTML_TAG_RE matches the same closing tags', function () {
    for (const s of ['</div>', '</my-tag >', '</a\n>']) {
      assert.equal(HTML_TAG_RE.exec(s)[0], s)
    }
    assert.equal(HTML_TAG_RE.test('</1a>'), false)
    assert.equal(HTML_TAG_RE.test('</>'), false)
  })

  it('regex sources contain the close-tag alternative unchanged', function () {
    const close = '<\\/[A-Za-z][A-Za-z0-9\\-]*[ \\t\\n\\r]*>'
    assert.ok(HTML_OPEN_CLOSE_TAG_RE.source.endsWith('|' + close + ')'))
    assert.ok(HTML_TAG_RE.source.includes('|' + close + '|'))
  })
})
