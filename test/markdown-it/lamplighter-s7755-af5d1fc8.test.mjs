import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import table from '../../src/rules_block/table.ts'
import StateBlock from '../../src/rules_block/state_block.ts'

function runTable (src) {
  const md = markdownit()
  const state = new StateBlock(src, md, {}, [])
  return table(state, 0, state.lineMax, true)
}

function aligns (tokens) {
  return tokens.filter(t => t.type === 'th_open').map(t => t.attrGet('style'))
}

describe('table header trailing empty cell removal (pin)', function () {
  it('drops the trailing empty cell when the header ends with a pipe', function () {
    const md = markdownit()
    const src = '| a | b |\n|---|:-:|\n| 1 | 2 |'
    assert.equal(runTable(src), true)
    const tokens = md.parse(src, {})
    assert.deepEqual(aligns(tokens), [null, 'text-align:center'])
    assert.equal(
      md.render(src),
      '<table>\n<thead>\n<tr>\n<th>a</th>\n<th style="text-align:center">b</th>\n</tr>\n</thead>\n' +
      '<tbody>\n<tr>\n<td>1</td>\n<td style="text-align:center">2</td>\n</tr>\n</tbody>\n</table>\n'
    )
  })

  it('keeps all cells when the header has no trailing pipe', function () {
    const md = markdownit()
    const src = 'a | b\n:--|--:'
    assert.equal(runTable(src), true)
    assert.deepEqual(aligns(md.parse(src, {})), ['text-align:left', 'text-align:right'])
    assert.equal(
      md.render(src),
      '<table>\n<thead>\n<tr>\n<th style="text-align:left">a</th>\n' +
      '<th style="text-align:right">b</th>\n</tr>\n</thead>\n</table>\n'
    )
  })

  it('does not build a table from a header that is only a pipe', function () {
    const md = markdownit()
    const src = '|\n|-|'
    assert.equal(runTable(src), false)
    assert.equal(md.parse(src, {}).some(t => t.type === 'table_open'), false)
    assert.equal(md.render(src), '<p>|\n|-|</p>\n')
  })
})
