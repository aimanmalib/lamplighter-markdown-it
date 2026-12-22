import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import html_inline from '../../src/rules_inline/html_inline.ts'
import StateInline from '../../src/rules_inline/state_inline.ts'

function runHtml (src, silent) {
  const md = markdownit({ html: true })
  const tokens = []
  const state = new StateInline(src, md, {}, tokens)
  const ok = html_inline(state, silent)
  return { ok, pos: state.pos, linkLevel: state.linkLevel, tokens }
}

describe('inline html rule open/close tag matching (pin)', function () {
  const md = markdownit({ html: true })

  it('renders open and close tags as raw html, stable across repeated calls', function () {
    for (let i = 0; i < 2; i++) {
      assert.equal(
        md.renderInline('foo <span class="x">bar</span> baz'),
        'foo <span class="x">bar</span> baz'
      )
      assert.equal(
        md.renderInline('a <a href="x">link</a> b'),
        'a <a href="x">link</a> b'
      )
    }
  })

  it('escapes text that is not a valid tag, stable across repeated calls', function () {
    for (let i = 0; i < 2; i++) {
      assert.equal(md.renderInline('a <1 b'), 'a &lt;1 b')
      assert.equal(md.renderInline('a <span b'), 'a &lt;span b')
      assert.equal(md.renderInline('a </1> b'), 'a &lt;/1&gt; b')
    }
  })

  it('pushes html_inline tokens and tracks link level', function () {
    for (let i = 0; i < 2; i++) {
      const open = runHtml('<span class="x">bar', false)
      assert.equal(open.ok, true)
      assert.equal(open.pos, 16)
      assert.equal(open.tokens.length, 1)
      assert.equal(open.tokens[0].type, 'html_inline')
      assert.equal(open.tokens[0].content, '<span class="x">')
      assert.equal(open.linkLevel, 0)

      const close = runHtml('</span> baz', false)
      assert.equal(close.ok, true)
      assert.equal(close.pos, 7)
      assert.equal(close.tokens[0].content, '</span>')

      const link = runHtml('<a href="x">link', false)
      assert.equal(link.ok, true)
      assert.equal(link.pos, 12)
      assert.equal(link.tokens[0].content, '<a href="x">')
      assert.equal(link.linkLevel, 1)

      const linkClose = runHtml('</a> b', false)
      assert.equal(linkClose.ok, true)
      assert.equal(linkClose.pos, 4)
      assert.equal(linkClose.linkLevel, -1)
    }
  })

  it('advances without tokens in silent mode', function () {
    for (let i = 0; i < 2; i++) {
      const r = runHtml('<span class="x">bar', true)
      assert.equal(r.ok, true)
      assert.equal(r.pos, 16)
      assert.equal(r.tokens.length, 0)
    }
  })

  it('returns false when the tag regexp does not match', function () {
    for (let i = 0; i < 2; i++) {
      for (const src of ['<span b', '</1> b', '<1 b']) {
        for (const silent of [false, true]) {
          const r = runHtml(src, silent)
          assert.equal(r.ok, false)
          assert.equal(r.pos, 0)
          assert.equal(r.tokens.length, 0)
        }
      }
    }
  })
})
