import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import MarkdownIt from '../../src/markdownit.ts'

describe('MarkdownIt.disable (pin)', function () {
  it('throws for a single unknown rule', function () {
    const md = new MarkdownIt()
    assert.throws(() => md.disable('nonexistent_rule'), {
      message: 'MarkdownIt. Failed to disable unknown rule(s): nonexistent_rule'
    })
  })

  it('names only the unknown rules in a list', function () {
    const md = new MarkdownIt()
    assert.throws(() => md.disable(['emphasis', 'bogus']), {
      message: 'MarkdownIt. Failed to disable unknown rule(s): bogus'
    })
  })

  it('returns the instance when ignoreInvalid is set', function () {
    const md = new MarkdownIt()
    assert.strictEqual(md.disable('bogus', true), md)
  })

  it('disables a known rule', function () {
    const md = new MarkdownIt()
    assert.strictEqual(md.render('*a*'), '<p><em>a</em></p>\n')
    assert.strictEqual(md.disable('emphasis'), md)
    assert.strictEqual(md.render('*a*'), '<p>*a*</p>\n')
  })
})
