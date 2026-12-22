import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import ParserCore from '../../src/parser_core.ts'
import StateCore from '../../src/rules_core/state_core.ts'
import r_normalize from '../../src/rules_core/normalize.ts'
import r_block from '../../src/rules_core/block.ts'
import r_strip_references from '../../src/rules_core/strip_references.ts'
import r_inline from '../../src/rules_core/inline.ts'
import r_linkify from '../../src/rules_core/linkify.ts'
import r_replacements from '../../src/rules_core/replacements.ts'
import r_smartquotes from '../../src/rules_core/smartquotes.ts'
import r_text_join from '../../src/rules_core/text_join.ts'

describe('ParserCore constructor rule registration (pin)', function () {
  it('registers the 8 core rules in order', function () {
    const core = new ParserCore()
    const rules = core.ruler.getRules('')
    assert.equal(rules.length, 8)
    assert.deepEqual(rules, [
      r_normalize,
      r_block,
      r_strip_references,
      r_inline,
      r_linkify,
      r_replacements,
      r_smartquotes,
      r_text_join
    ])
    assert.deepEqual(
      core.ruler.__rules__.map(r => r.name),
      ['normalize', 'block', 'strip_references', 'inline', 'linkify',
        'replacements', 'smartquotes', 'text_join']
    )
  })

  it('process produces tokens for a short markdown string', function () {
    const core = new ParserCore()
    const md = markdownit()
    const state = new StateCore('# hi *x*', md, {})
    core.process(state)
    assert.deepEqual(
      state.tokens.map(t => t.type),
      ['heading_open', 'inline', 'heading_close']
    )
    assert.deepEqual(
      state.tokens[1].children.map(t => t.type),
      ['text', 'em_open', 'text', 'em_close']
    )
  })
})
