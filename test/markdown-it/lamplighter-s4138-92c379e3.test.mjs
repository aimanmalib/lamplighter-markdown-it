import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import ParserBlock from '../../src/parser_block.ts'

describe('ParserBlock terminator check after a reference (pin)', function () {
  it('a heading interrupts after a reference definition', function () {
    assert.equal(markdownit().render('[id]: /url\n# Heading\n'), '<h1>Heading</h1>\n')
  })

  it('a blockquote interrupts after a reference definition', function () {
    assert.equal(
      markdownit().render('[id]: /url\n> quote\n'),
      '<blockquote>\n<p>quote</p>\n</blockquote>\n'
    )
  })

  it('plain text after a reference definition becomes a paragraph', function () {
    assert.equal(markdownit().render('[id]: /url\nplain text\n'), '<p>plain text</p>\n')
  })

  it('the reference still resolves when followed by other blocks', function () {
    assert.equal(
      markdownit().render('[id]: /url\n# [x][id]\n'),
      '<h1><a href="/url">x</a></h1>\n'
    )
  })

  it('calls terminator rules silently with parentType paragraph, then restores it', function () {
    const md = markdownit()
    assert.ok(md.block instanceof ParserBlock)
    const calls = []
    md.block.ruler.before('heading', 'spy', function (state, line, endLine, silent) {
      calls.push({ line, endLine, silent, parentType: state.parentType })
      return false
    }, { alt: ['paragraph'] })

    assert.equal(md.render('[id]: /url\nplain text\n'), '<p>plain text</p>\n')

    const silentCalls = calls.filter(c => c.silent)
    assert.deepEqual(silentCalls, [
      { line: 1, endLine: 2, silent: true, parentType: 'paragraph' }
    ])
    // main loop calls for line 1 see the restored parent type
    const mainCalls = calls.filter(c => !c.silent && c.line === 1)
    assert.ok(mainCalls.length > 0)
    for (const c of mainCalls) assert.equal(c.parentType, 'root')
  })

  it('stops at the first matching terminator rule', function () {
    const md = markdownit()
    let spyCalled = false
    // placed after blockquote in the paragraph chain; blockquote matches first
    md.block.ruler.after('blockquote', 'spy2', function (state, line, endLine, silent) {
      if (silent && state.parentType === 'paragraph') spyCalled = true
      return false
    }, { alt: ['paragraph'] })
    assert.equal(
      md.render('[id]: /url\n> quote\n'),
      '<blockquote>\n<p>quote</p>\n</blockquote>\n'
    )
    assert.equal(spyCalled, false)
  })
})
