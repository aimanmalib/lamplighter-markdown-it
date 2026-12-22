import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HTML_TAG_RE } from '../../src/common/html_re.ts'

describe('html_re processing instruction (pin)', function () {
  it('HTML_TAG_RE matches processing instructions, including multi-line', function () {
    for (const s of ['<?xml version="1.0"?>', '<?php\necho 1;\n?>', '<??>', '<?a\r\n\tb?>']) {
      const m = HTML_TAG_RE.exec(s)
      assert.ok(m, s)
      assert.equal(m[0], s)
    }
  })

  it('HTML_TAG_RE stops at the first ?> (lazy)', function () {
    assert.equal(HTML_TAG_RE.exec('<?a?>b?>')[0], '<?a?>')
    assert.equal(HTML_TAG_RE.exec('<?x?> tail')[0], '<?x?>')
  })

  it('HTML_TAG_RE rejects unterminated or malformed processing instructions', function () {
    for (const s of ['<?unterminated', '<?>', '<?a?', '<?a>', ' <?a?>', '<\\?a?>']) {
      assert.equal(HTML_TAG_RE.test(s), false, s)
    }
  })

  it('regex source contains the processing alternative unchanged', function () {
    const processing = '<[?][\\s\\S]*?[?]>'
    assert.equal(processing.length, 16)
    assert.equal(processing.split('\\').length - 1, 2)
    assert.ok(HTML_TAG_RE.source.includes('|' + processing + '|'))
  })
})
