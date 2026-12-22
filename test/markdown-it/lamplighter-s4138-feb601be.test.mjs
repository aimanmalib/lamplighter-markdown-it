import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import ParserInline from '../../src/parser_inline.ts'
import r_balance_pairs from '../../src/rules_inline/balance_pairs.ts'
import r_strikethrough from '../../src/rules_inline/strikethrough.ts'
import r_emphasis from '../../src/rules_inline/emphasis.ts'
import r_fragments_join from '../../src/rules_inline/fragments_join.ts'

const EXPECTED_NAMES2 = ['balance_pairs', 'strikethrough', 'emphasis', 'fragments_join']

describe('ParserInline constructor registers post-processing rules in ruler2 (pin)', function () {
  it('pushes ruler2 rules in the original order, enabled, with no alt chains', function () {
    const parser = new ParserInline()
    assert.deepEqual(parser.ruler2.__rules__.map(r => r.name), EXPECTED_NAMES2)
    for (const r of parser.ruler2.__rules__) {
      assert.equal(r.enabled, true)
      assert.deepEqual(r.alt, [])
    }
  })

  it('pairs each name with its post-processing function', function () {
    const parser = new ParserInline()
    assert.deepEqual(parser.ruler2.getRules(''), [
      r_balance_pairs,
      r_strikethrough.postProcess,
      r_emphasis.postProcess,
      r_fragments_join
    ])
  })

  it('separate instances get independent ruler2 instances', function () {
    const a = new ParserInline()
    const b = new ParserInline()
    a.ruler2.disable('emphasis')
    assert.equal(a.ruler2.getRules('').length, 3)
    assert.equal(b.ruler2.getRules('').length, 4)
  })

  it('renders emphasis and strikethrough unchanged', function () {
    assert.equal(
      markdownit().render('**bold** ~~strike~~ *em*'),
      '<p><strong>bold</strong> <s>strike</s> <em>em</em></p>\n'
    )
    assert.equal(markdownit().render('**a *b'), '<p>**a *b</p>\n')
  })
})
