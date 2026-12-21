import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import image from '../../src/rules_inline/image.ts'
import StateInline from '../../src/rules_inline/state_inline.ts'

function run (src, env = {}, silent = false) {
  const md = markdownit()
  const tokens = []
  const state = new StateInline(src, md, env, tokens)
  const ok = image(state, silent)
  return { ok, pos: state.pos, tokens }
}

describe('image rule (pin)', function () {
  const md = markdownit()

  it('renders inline images', function () {
    assert.equal(md.render('![alt](src)'), '<p><img src="src" alt="alt"></p>\n')
    assert.equal(
      md.render('![alt]( <src> "title" )'),
      '<p><img src="src" alt="alt" title="title"></p>\n'
    )
    assert.equal(md.render('![alt](bad)'), '<p><img src="bad" alt="alt"></p>\n')
    assert.equal(
      md.render('![alt](javascript:alert(1))'),
      '<p>![alt](javascript:alert(1))</p>\n'
    )
  })

  it('renders reference images', function () {
    assert.equal(
      md.render('![alt][ref]\n\n[ref]: /url'),
      '<p><img src="/url" alt="alt"></p>\n'
    )
    assert.equal(
      md.render('![alt]\n\n[alt]: /url "t"'),
      '<p><img src="/url" alt="alt" title="t"></p>\n'
    )
    assert.equal(md.render('![alt][nope]'), '<p>![alt][nope]</p>\n')
  })

  it('does not match non-images', function () {
    assert.equal(md.render('!x'), '<p>!x</p>\n')
    assert.equal(md.render('![unclosed'), '<p>![unclosed</p>\n')
  })

  it('direct rule calls', function () {
    assert.deepEqual(run('!x'), { ok: false, pos: 0, tokens: [] })
    assert.deepEqual(run('![unclosed'), { ok: false, pos: 0, tokens: [] })

    const r = run('![alt]( <src> "title" )')
    assert.equal(r.ok, true)
    assert.equal(r.pos, 23)
    assert.equal(r.tokens.length, 1)
    assert.deepEqual(r.tokens[0].attrs, [['src', 'src'], ['alt', ''], ['title', 'title']])

    const s = run('![alt](src)', {}, true)
    assert.equal(s.ok, true)
    assert.equal(s.pos, 11)
    assert.equal(s.tokens.length, 0)

    const ref = run('![alt][ref]', { references: { REF: { href: '/url', title: '' } } })
    assert.equal(ref.ok, true)
    assert.equal(ref.pos, 11)
    assert.deepEqual(ref.tokens[0].attrs, [['src', '/url'], ['alt', '']])
    assert.deepEqual(ref.tokens[0].meta, Object.assign(Object.create(null), { label: 'REF' }))
  })
})
