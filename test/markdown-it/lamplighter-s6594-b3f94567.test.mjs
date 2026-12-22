import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import entity from '../../src/rules_inline/entity.ts'
import StateInline from '../../src/rules_inline/state_inline.ts'

function runEntity (src, silent) {
  const md = markdownit()
  const tokens = []
  const state = new StateInline(src, md, {}, tokens)
  const ok = entity(state, silent)
  return { ok, pos: state.pos, tokens }
}

describe('inline entity rule named entities (pin)', function () {
  const md = markdownit()

  it('decodes known named entities in plain text', function () {
    assert.equal(md.renderInline('a &quot; b'), 'a &quot; b')
    assert.equal(md.renderInline('a &amp; b'), 'a &amp; b')
    assert.equal(md.renderInline('&copy; 2024'), '\u00A9 2024')
  })

  it('leaves unknown names and non-letters as literal text', function () {
    assert.equal(md.renderInline('&foobar;'), '&amp;foobar;')
    assert.equal(md.renderInline('& x'), '&amp; x')
  })

  it('handles named entities inside link text (silent scan)', function () {
    assert.equal(
      md.renderInline('[a&copy;b](http://x)'),
      '<a href="http://x">a\u00A9b</a>'
    )
    assert.equal(
      md.renderInline('[a&rsqb;b](http://x)'),
      '<a href="http://x">a]b</a>'
    )
  })

  it('produces text_special tokens in normal mode', function () {
    for (const [src, content, markup] of [
      ['&quot;rest', '"', '&quot;'],
      ['&amp;rest', '&', '&amp;'],
      ['&copy;rest', '\u00A9', '&copy;']
    ]) {
      const r = runEntity(src, false)
      assert.equal(r.ok, true)
      assert.equal(r.pos, markup.length)
      assert.equal(r.tokens.length, 1)
      assert.equal(r.tokens[0].type, 'text_special')
      assert.equal(r.tokens[0].content, content)
      assert.equal(r.tokens[0].markup, markup)
      assert.equal(r.tokens[0].info, 'entity')
    }
  })

  it('advances without tokens in silent mode', function () {
    const r = runEntity('&copy;rest', true)
    assert.equal(r.ok, true)
    assert.equal(r.pos, 6)
    assert.equal(r.tokens.length, 0)
  })

  it('returns false for unknown names and non-letters', function () {
    for (const src of ['&foobar;', '& x']) {
      for (const silent of [false, true]) {
        const r = runEntity(src, silent)
        assert.equal(r.ok, false)
        assert.equal(r.pos, 0)
        assert.equal(r.tokens.length, 0)
      }
    }
  })
})
