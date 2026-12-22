import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import smartquotes from '../../src/rules_core/smartquotes.ts'

function makeMd () {
  return markdownit({ typographer: true })
}

describe('smartquotes applyReplacements loop (pin)', function () {
  it('is the registered core rule', function () {
    const md = markdownit()
    const rule = md.core.ruler.__rules__.find(r => r.name === 'smartquotes')
    assert.equal(rule.fn, smartquotes)
  })

  it('replaces several quote pairs in one text token', function () {
    const md = makeMd()
    assert.equal(
      md.render('"foo" \'bar\''),
      '<p>\u201cfoo\u201d \u2018bar\u2019</p>\n'
    )
  })

  it('replaces nested quotes in one text token', function () {
    const md = makeMd()
    assert.equal(
      md.render('\'a "b" c\''),
      '<p>\u2018a \u201cb\u201d c\u2019</p>\n'
    )
  })

  it('handles apostrophes alongside quotes and keeps trailing text', function () {
    const md = makeMd()
    assert.equal(
      md.render('"it\'s" here'),
      '<p>\u201cit\u2019s\u201d here</p>\n'
    )
  })

  it('leaves text with no quotes unchanged', function () {
    const md = makeMd()
    assert.equal(md.render('plain text'), '<p>plain text</p>\n')
  })
})
