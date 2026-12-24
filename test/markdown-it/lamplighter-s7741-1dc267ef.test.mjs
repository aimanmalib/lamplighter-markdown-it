import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

describe('reference block rule env.references storage (pin)', function () {
  it('keeps the first definition when a label is defined twice', function () {
    const md = markdownit()
    const env = {}
    const html = md.render('[foo]: /a\n[foo]: /b\n\n[foo]', env)
    assert.equal(html, '<p><a href="/a">foo</a></p>\n')
    assert.equal(env.references.FOO.href, '/a')
    assert.deepEqual(Object.keys(env.references), ['FOO'])
  })

  it('stores title and href for a single titled definition', function () {
    const md = markdownit()
    const env = {}
    md.parse('[bar]: /url "t"', env)
    assert.deepEqual({ ...env.references.BAR }, { title: 't', href: '/url' })
  })

  it('does not overwrite an entry already present in env.references', function () {
    const md = markdownit()
    const env = { references: { BAZ: { title: '', href: '/pre' } } }
    const html = md.render('[baz]: /new\n\n[baz]', env)
    assert.equal(html, '<p><a href="/pre">baz</a></p>\n')
    assert.equal(env.references.BAZ.href, '/pre')
  })
})
