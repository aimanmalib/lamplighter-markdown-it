import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import Renderer from '../../src/renderer.ts'
import Token from '../../src/token.ts'

describe('Renderer.renderInline rule lookup (pin)', function () {
  const options = markdownit().options

  function textToken (content) {
    const t = new Token('text', '', 0)
    t.content = content
    return t
  }

  it('uses the rule registered for the token type', function () {
    const renderer = new Renderer()
    assert.equal(renderer.renderInline([textToken('a<b')], options, {}), 'a&lt;b')
  })

  it('falls back to renderToken when no rule exists for the type', function () {
    const renderer = new Renderer()
    const open = new Token('custom_open', 'span', 1)
    assert.equal(renderer.renderInline([open], options, {}), '<span>')
  })

  it('falls back to renderToken after a rule is deleted', function () {
    const renderer = new Renderer()
    delete renderer.rules.text
    const t = textToken('ignored')
    t.tag = 'em'
    t.nesting = 1
    assert.equal(renderer.renderInline([t], options, {}), '<em>')
  })

  it('mixes rule and fallback tokens in order', function () {
    const renderer = new Renderer()
    const open = new Token('custom_open', 'span', 1)
    const close = new Token('custom_close', 'span', -1)
    assert.equal(renderer.renderInline([open, textToken('x'), close], options, {}), '<span>x</span>')
    assert.equal(renderer.renderInline([], options, {}), '')
  })
})
