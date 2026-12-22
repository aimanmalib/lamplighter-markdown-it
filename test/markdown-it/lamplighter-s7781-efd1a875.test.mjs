import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import replace from '../../src/rules_core/replacements.ts'

// Parse without typographer, then run the replacements rule directly on the
// resulting tokens and render them.
const md = markdownit({ typographer: false })

function run (src) {
  const tokens = md.parseInline(src, {})
  replace({ md: { options: { typographer: true } }, tokens })
  return md.renderer.render(tokens, md.options, {})
}

describe('rules_core replacements +- (pin)', function () {
  it('replaces +- with ± in plain text', function () {
    assert.strictEqual(run('a +- b'), 'a ± b')
    assert.strictEqual(run('+-+-'), '±±')
    assert.strictEqual(run('x+-y'), 'x±y')
  })

  it('matches full markdown-it rendering with typographer enabled', function () {
    const typo = markdownit({ typographer: true })
    assert.strictEqual(typo.renderInline('a +- b'), 'a ± b')
    assert.strictEqual(typo.renderInline('+-+-'), '±±')
    assert.strictEqual(typo.renderInline('x+-y'), 'x±y')
  })

  it('leaves +- inside an autolink unchanged', function () {
    assert.strictEqual(
      run('<http://a.com/+->'),
      '<a href="http://a.com/+-">http://a.com/+-</a>'
    )
  })
})
