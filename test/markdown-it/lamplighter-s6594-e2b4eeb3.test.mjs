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

describe('inline entity rule numeric entities (pin)', function () {
  const md = markdownit()

  it('decodes decimal and hex numeric entities', function () {
    assert.equal(md.renderInline('&#123;'), '{')
    assert.equal(md.renderInline('&#xAF;'), '\u00AF')
    assert.equal(md.renderInline('&#XAF;'), '\u00AF')
    assert.equal(md.renderInline('a&#35;b'), 'a#b')
  })

  it('replaces invalid code points with U+FFFD', function () {
    assert.equal(md.renderInline('&#0;'), '\uFFFD')
    assert.equal(md.renderInline('&#x110000;'), '\uFFFD')
  })

  it('leaves malformed numeric entities as literal text', function () {
    assert.equal(md.renderInline('&#;'), '&amp;#;')
    assert.equal(md.renderInline('&#xZZ;'), '&amp;#xZZ;')
    assert.equal(md.renderInline('&#12345678;'), '&amp;#12345678;')
  })

  it('handles entities inside link text (silent scan)', function () {
    assert.equal(
      md.renderInline('[a&#123;b](http://x)'),
      '<a href="http://x">a{b</a>'
    )
    assert.equal(
      md.renderInline('[a&#93;b](http://x)'),
      '<a href="http://x">a]b</a>'
    )
  })

  it('produces a text_special token in normal mode', function () {
    const r = runEntity('&#xAF;rest', false)
    assert.equal(r.ok, true)
    assert.equal(r.pos, 6)
    assert.equal(r.tokens.length, 1)
    assert.equal(r.tokens[0].type, 'text_special')
    assert.equal(r.tokens[0].content, '\u00AF')
    assert.equal(r.tokens[0].markup, '&#xAF;')
    assert.equal(r.tokens[0].info, 'entity')
  })

  it('advances without tokens in silent mode', function () {
    const r = runEntity('&#123;rest', true)
    assert.equal(r.ok, true)
    assert.equal(r.pos, 6)
    assert.equal(r.tokens.length, 0)
  })

  it('returns false for non-matching numeric input', function () {
    const r = runEntity('&#xZZ;', false)
    assert.equal(r.ok, false)
    assert.equal(r.pos, 0)
    assert.equal(r.tokens.length, 0)
  })
})
