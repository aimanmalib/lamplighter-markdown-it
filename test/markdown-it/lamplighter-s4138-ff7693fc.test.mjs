import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import ParserBlock from '../../src/parser_block.ts'
import r_table from '../../src/rules_block/table.ts'
import r_code from '../../src/rules_block/code.ts'
import r_fence from '../../src/rules_block/fence.ts'
import r_blockquote from '../../src/rules_block/blockquote.ts'
import r_hr from '../../src/rules_block/hr.ts'
import r_list from '../../src/rules_block/list.ts'
import r_reference from '../../src/rules_block/reference.ts'
import r_html_block from '../../src/rules_block/html_block.ts'
import r_heading from '../../src/rules_block/heading.ts'
import r_lheading from '../../src/rules_block/lheading.ts'
import r_paragraph from '../../src/rules_block/paragraph.ts'

describe('ParserBlock constructor (pin)', function () {
  it('registers the 11 block rules in order', function () {
    const pb = new ParserBlock()
    assert.deepEqual(pb.ruler.getRules(''), [
      r_table, r_code, r_fence, r_blockquote, r_hr, r_list,
      r_reference, r_html_block, r_heading, r_lheading, r_paragraph
    ])
  })

  it('builds the alt chains', function () {
    const ruler = new ParserBlock().ruler
    assert.deepEqual(ruler.getRules('paragraph'), [
      r_table, r_fence, r_blockquote, r_hr, r_list, r_html_block, r_heading
    ])
    assert.deepEqual(ruler.getRules('reference'), [
      r_table, r_fence, r_blockquote, r_hr, r_list, r_html_block, r_heading, r_lheading
    ])
    assert.deepEqual(ruler.getRules('blockquote'), [
      r_fence, r_blockquote, r_hr, r_list, r_html_block, r_heading
    ])
    assert.deepEqual(ruler.getRules('list'), [r_fence, r_blockquote, r_hr])
  })

  it('keeps instances independent', function () {
    const a = new ParserBlock()
    const b = new ParserBlock()
    a.ruler.disable('table')
    assert.equal(a.ruler.getRules('paragraph').includes(r_table), false)
    assert.equal(b.ruler.getRules('paragraph')[0], r_table)
  })

  it('renders a mixed document as before', function () {
    const src = [
      '# Title',
      '',
      '| a | b |',
      '| - | - |',
      '| 1 | 2 |',
      '',
      '```js',
      'x',
      '```',
      '',
      '- one',
      '- two',
      ''
    ].join('\n')
    assert.equal(
      markdownit().render(src),
      '<h1>Title</h1>\n' +
      '<table>\n<thead>\n<tr>\n<th>a</th>\n<th>b</th>\n</tr>\n</thead>\n' +
      '<tbody>\n<tr>\n<td>1</td>\n<td>2</td>\n</tr>\n</tbody>\n</table>\n' +
      '<pre><code class="language-js">x\n</code></pre>\n' +
      '<ul>\n<li>one</li>\n<li>two</li>\n</ul>\n'
    )
  })
})
