import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import image from '../../src/rules_inline/image.ts'

function runImage (src, env = {}) {
  const md = markdownit()
  const state = new md.inline.State(src, md, env, [])
  const ok = image(state, false)
  return { ok, state }
}

describe('image rule (pin)', function () {
  const md = markdownit()

  it('inline link with title', function () {
    assert.equal(md.render('![foo](/url "title")'),
      '<p><img src="/url" alt="foo" title="title"></p>\n')
    const { ok, state } = runImage('![foo](/url "title")')
    assert.equal(ok, true)
    assert.equal(state.pos, '![foo](/url "title")'.length)
  })

  it('angle-bracket destination with spaces', function () {
    assert.equal(md.render('![foo](  <a b>  )'),
      '<p><img src="a%20b" alt="foo"></p>\n')
  })

  it('full reference', function () {
    assert.equal(md.render('![foo][bar]\n\n[bar]: /url'),
      '<p><img src="/url" alt="foo"></p>\n')
  })

  it('collapsed and shortcut references', function () {
    assert.equal(md.render('![foo][]\n\n[foo]: /url'),
      '<p><img src="/url" alt="foo"></p>\n')
    assert.equal(md.render('![foo]\n\n[foo]: /url'),
      '<p><img src="/url" alt="foo"></p>\n')
  })

  it('missing ] returns false', function () {
    const { ok, state } = runImage('![foo')
    assert.equal(ok, false)
    assert.equal(state.pos, 0)
    assert.equal(md.render('![foo'), '<p>![foo</p>\n')
  })
})
