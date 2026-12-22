import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import link from '../../src/rules_inline/link.ts'

describe('link rule reference-env guard (pin)', function () {
  it('returns false when env has no references property', function () {
    const md = markdownit()
    for (const src of ['[foo][bar]', '[foo]', '[foo](']) {
      const state = new md.inline.State(src, md, {}, [])
      assert.equal(link(state, false), false, src)
      assert.equal(state.tokens.length, 0, src)
      assert.equal(state.pos, 0, src)
    }
  })

  it('leaves reference-style text literal without definitions', function () {
    const md = markdownit()
    assert.equal(md.render('[foo][bar]'), '<p>[foo][bar]</p>\n')
    assert.equal(md.render('[foo]'), '<p>[foo]</p>\n')
    assert.equal(md.render('[foo]('), '<p>[foo](</p>\n')
  })

  it('renders the link when references are defined', function () {
    const md = markdownit()
    assert.equal(md.render('[foo][bar]\n\n[bar]: /url\n'), '<p><a href="/url">foo</a></p>\n')
    assert.equal(md.render('[bar]\n\n[bar]: /url\n'), '<p><a href="/url">bar</a></p>\n')
    assert.equal(md.render('[bar](\n\n[bar]: /url\n'), '<p><a href="/url">bar</a>(</p>\n')
  })

  it('calls the rule directly with an env holding references', function () {
    const md = markdownit()
    const env = { references: { BAR: { href: '/url', title: '' } } }
    const state = new md.inline.State('[foo][bar]', md, env, [])
    assert.equal(link(state, true), true)
    assert.equal(state.pos, 10)
    const missing = new md.inline.State('[foo][baz]', md, env, [])
    assert.equal(link(missing, true), false)
  })
})
