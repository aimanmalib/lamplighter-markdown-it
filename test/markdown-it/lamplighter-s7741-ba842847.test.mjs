import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

describe('image rule reference lookup (pin)', function () {
  it('does not produce an image when env has no references', function () {
    const md = markdownit()
    assert.equal(md.renderInline('![alt][foo]', {}), '![alt][foo]')
    assert.equal(md.renderInline('![foo]', {}), '![foo]')
  })

  it('renders an image from env references', function () {
    const md = markdownit()
    const env = { references: { FOO: { href: '/img.png', title: 'Title' } } }
    assert.equal(
      md.renderInline('![alt][foo]', env),
      '<img src="/img.png" alt="alt" title="Title">'
    )
    assert.equal(
      md.renderInline('![foo]', env),
      '<img src="/img.png" alt="foo" title="Title">'
    )
  })

  it('renders an image from a reference definition in the document', function () {
    const md = markdownit()
    assert.equal(
      md.render('[foo]: /url "t"\n\n![foo]\n'),
      '<p><img src="/url" alt="foo" title="t"></p>\n'
    )
  })
})
