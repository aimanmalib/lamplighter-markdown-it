import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import html_block from '../../src/rules_block/html_block.ts'

describe('html_block open/close tag sequence (pin)', function () {
  const md = markdownit({ html: true })

  it('exports the rule function', function () {
    assert.equal(typeof html_block, 'function')
  })

  it('a lone non-block-name open tag followed by spaces forms an html block', function () {
    const tokens = md.parse('<custom-tag>  \n\nafter', {})
    assert.equal(tokens[0].type, 'html_block')
    assert.equal(tokens[0].content, '<custom-tag>  \n')
    assert.deepEqual(tokens[0].map, [0, 1])
    assert.equal(md.render('<custom-tag>  \n\nafter'), '<custom-tag>  \n<p>after</p>\n')
  })

  it('a lone close tag followed by a tab forms an html block', function () {
    const tokens = md.parse('</custom-tag>\t\n\nafter', {})
    assert.equal(tokens[0].type, 'html_block')
    assert.equal(tokens[0].content, '</custom-tag>\t\n')
    assert.equal(md.render('</custom-tag>\t\n\nafter'), '</custom-tag>\t\n<p>after</p>\n')
  })

  it('the block continues until a blank line', function () {
    assert.equal(md.render('<custom-tag>\n*x*\n\n*y*'), '<custom-tag>\n*x*\n<p><em>y</em></p>\n')
  })

  it('text after the tag on the same line is not an html block', function () {
    const tokens = md.parse('<custom-tag> x', {})
    assert.equal(tokens[0].type, 'paragraph_open')
    assert.equal(md.render('<custom-tag> x'), '<p><custom-tag> x</p>\n')
  })

  it('cannot interrupt a paragraph', function () {
    const tokens = md.parse('text\n<custom-tag>', {})
    assert.deepEqual(tokens.map(t => t.type), ['paragraph_open', 'inline', 'paragraph_close'])
    assert.equal(md.render('text\n<custom-tag>'), '<p>text\n<custom-tag></p>\n')
  })

  it('is ignored when html is disabled', function () {
    assert.equal(markdownit().render('<custom-tag>\n\nafter'), '<p>&lt;custom-tag&gt;</p>\n<p>after</p>\n')
  })
})
