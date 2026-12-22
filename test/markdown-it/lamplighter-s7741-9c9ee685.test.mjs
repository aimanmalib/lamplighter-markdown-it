import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

describe('reference definition env.references handling (pin)', function () {
  it('creates env.references when missing', function () {
    const md = markdownit()
    const env = {}
    const html = md.render('[foo]: /url "title"\n\n[foo]', env)
    assert.deepEqual(env.references, { FOO: { title: 'title', href: '/url' } })
    assert.equal(html, '<p><a href="/url" title="title">foo</a></p>\n')
  })

  it('keeps existing env.references and does not overwrite a label', function () {
    const md = markdownit()
    const env = { references: { BAR: { title: 'b', href: '/bar' }, FOO: { title: 'old', href: '/old' } } }
    const html = md.render('[foo]: /url "title"\n[baz]: /baz\n\n[foo] [bar] [baz]', env)
    assert.deepEqual(env.references, {
      BAR: { title: 'b', href: '/bar' },
      FOO: { title: 'old', href: '/old' },
      BAZ: { title: '', href: '/baz' }
    })
    assert.equal(
      html,
      '<p><a href="/old" title="old">foo</a> <a href="/bar" title="b">bar</a> <a href="/baz">baz</a></p>\n'
    )
  })

  it('first definition of the same label wins', function () {
    const md = markdownit()
    const env = {}
    const html = md.render('[foo]: /first "one"\n[Foo]: /second "two"\n\n[foo]', env)
    assert.deepEqual(env.references, { FOO: { title: 'one', href: '/first' } })
    assert.equal(html, '<p><a href="/first" title="one">foo</a></p>\n')
  })
})
