import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

describe('Renderer.render rule dispatch (pin)', function () {
  it('routes inline, ruled and unruled tokens', function () {
    const md = markdownit()
    const tokens = md.parse('para *em*\n\n```\ncode\n```\n', {})
    assert.deepEqual(tokens.map(t => t.type), ['paragraph_open', 'inline', 'paragraph_close', 'fence'])
    assert.equal(md.renderer.rules.paragraph_open, undefined)
    assert.equal(
      md.renderer.render(tokens, md.options, {}),
      '<p>para <em>em</em></p>\n<pre><code>code\n</code></pre>\n'
    )
  })

  it('falls back to renderToken when a rule is set to undefined', function () {
    const md = markdownit()
    md.renderer.rules.fence = undefined
    const tokens = md.parse('```\ncode\n```\n', {})
    assert.equal(md.renderer.render(tokens, md.options, {}), '<code>\n')
  })
})
