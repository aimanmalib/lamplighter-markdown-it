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

describe('link rule (pin)', function () {
  const md = markdownit()

  it('renders inline links', function () {
    assert.equal(
      md.render('[a](  <b>  "t"  )'),
      '<p><a href="b" title="t">a</a></p>\n'
    )
    assert.equal(md.render("[a](b 't')"), '<p><a href="b" title="t">a</a></p>\n')
    assert.equal(md.render('[a]()'), '<p><a href="">a</a></p>\n')
  })

  it('renders reference links', function () {
    assert.equal(
      md.render('[a][ref]\n\n[ref]: /url'),
      '<p><a href="/url">a</a></p>\n'
    )
    assert.equal(
      md.render('[a][]\n\n[a]: /url'),
      '<p><a href="/url">a</a></p>\n'
    )
    assert.equal(md.render('[a]'), '<p>[a]</p>\n')
  })

  it('direct rule calls', function () {
    assert.deepEqual(run('x'), { ok: false, pos: 0, tokens: [] })
    assert.deepEqual(run('[a'), { ok: false, pos: 0, tokens: [] })
    assert.deepEqual(run('[a]'), { ok: false, pos: 0, tokens: [] })

    const r = run('[a](  <b>  "t"  )')
    assert.equal(r.ok, true)
    assert.equal(r.pos, 17)
    assert.equal(r.tokens.length, 3)
    assert.deepEqual(r.tokens[0].attrs, [['href', 'b'], ['title', 't']])

    const s = run('[a](b)', {}, true)
    assert.equal(s.ok, true)
    assert.equal(s.pos, 6)
    assert.equal(s.tokens.length, 0)

    const ref = run('[a][ref]', { references: { REF: { href: '/url', title: '' } } })
    assert.equal(ref.ok, true)
    assert.equal(ref.pos, 8)
    assert.deepEqual(ref.tokens[0].attrs, [['href', '/url']])
  })
})
