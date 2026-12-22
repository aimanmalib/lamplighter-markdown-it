import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import table from '../../src/rules_block/table.ts'
import StateBlock from '../../src/rules_block/state_block.ts'

function runTable (src, silent) {
  const md = markdownit()
  const tokens = []
  const state = new StateBlock(src, md, {}, tokens)
  const result = table(state, 0, state.lineMax, silent)
  return { result, tokens }
}

describe('rules_block/table header-without-pipe check (pin)', function () {
  it('rejects a header line without a pipe before a valid delimiter row', function () {
    for (const src of ['abc\n|---|\n', 'abc\n---|---\n']) {
      assert.strictEqual(runTable(src, true).result, false)
      const { result, tokens } = runTable(src, false)
      assert.strictEqual(result, false)
      assert.strictEqual(tokens.length, 0)
      assert.ok(!markdownit().render(src).includes('<table>'))
    }
  })

  it('accepts a header line with pipes and renders two columns', function () {
    const src = '| a | b |\n|---|---|\n'
    assert.strictEqual(runTable(src, true).result, true)

    const { result, tokens } = runTable(src, false)
    assert.strictEqual(result, true)
    assert.strictEqual(tokens[0].type, 'table_open')
    assert.strictEqual(tokens.filter(t => t.type === 'th_open').length, 2)

    assert.strictEqual(markdownit().render(src),
      '<table>\n<thead>\n<tr>\n<th>a</th>\n<th>b</th>\n</tr>\n</thead>\n</table>\n')
  })
})
