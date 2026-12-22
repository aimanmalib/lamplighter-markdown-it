import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import link from '../../src/rules_inline/link.ts'
import StateInline from '../../src/rules_inline/state_inline.ts'

function run (src, env = {}, silent = false) {
  const md = markdownit()
  const tokens = []
  const state = new StateInline(src, md, env, tokens)
  const ok = link(state, silent)
  return { ok, pos: state.pos, tokens }
}

describe('link rule destination/title spacing (pin)', function () {
  const md = markdownit()

  it('renders destination and title surrounded by spaces', function () {
    assert.equal(
      md.render('[a](  /url  "t"  )'),
      '<p><a href="/url" title="t">a</a></p>\n'
    )
  })

  it('renders destination and title surrounded by newlines', function () {
    assert.equal(
      md.render('[a](\n/url\n"t"\n)'),
      '<p><a href="/url" title="t">a</a></p>\n'
    )
  })

  it('renders a bare destination', function () {
    assert.equal(md.render('[a](/url)'), '<p><a href="/url">a</a></p>\n')
  })

  it('does not parse a title without a separating space', function () {
    assert.equal(
      md.render('[a](/url"t")'),
      '<p><a href="/url%22t%22">a</a></p>\n'
    )
  })

  it('falls back to a reference when the destination is invalid', function () {
    assert.equal(
      md.render('[a]( <b )\n\n[a]: /x'),
      '<p><a href="/x">a</a>( &lt;b )</p>\n'
    )
  })

  it('direct rule calls', function () {
    const r = run('[a](  /url  "t"  )')
    assert.equal(r.ok, true)
    assert.equal(r.pos, 18)
    assert.deepEqual(r.tokens[0].attrs, [['href', '/url'], ['title', 't']])

    const n = run('[a](/url"t")')
    assert.equal(n.ok, true)
    assert.equal(n.pos, 12)
    assert.deepEqual(n.tokens[0].attrs, [['href', '/url%22t%22']])

    const f = run('[a]( <b )', { references: { A: { href: '/x', title: '' } } })
    assert.equal(f.ok, true)
    assert.equal(f.pos, 3)
    assert.deepEqual(f.tokens[0].attrs, [['href', '/x']])
  })
})
