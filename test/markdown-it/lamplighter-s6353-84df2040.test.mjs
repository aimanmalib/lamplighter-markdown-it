import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import entity from '../../src/rules_inline/entity.ts'
import StateInline from '../../src/rules_inline/state_inline.ts'

function run (src, silent = false) {
  const md = markdownit()
  const tokens = []
  const state = new StateInline(src, md, {}, tokens)
  const ok = entity(state, silent)
  return { ok, pos: state.pos, tokens }
}

describe('entity rule numeric entity matching (pin)', function () {
  const md = markdownit()

  it('decodes decimal entities', function () {
    assert.equal(md.renderInline('&#123;'), '{')
    const r = run('&#123;')
    assert.equal(r.ok, true)
    assert.equal(r.pos, 6)
    assert.equal(r.tokens[0].content, '{')
    assert.equal(r.tokens[0].markup, '&#123;')
    assert.equal(r.tokens[0].info, 'entity')
  })

  it('decodes hex entities case-insensitively', function () {
    assert.equal(md.renderInline('&#xAF;'), '\u00AF')
    assert.equal(md.renderInline('&#XAF;'), '\u00AF')
    assert.equal(md.renderInline('&#xaf;'), '\u00AF')
  })

  it('maps a 7-digit invalid code to U+FFFD', function () {
    assert.equal(md.renderInline('&#1234567;'), '\uFFFD')
    const r = run('&#1234567;')
    assert.equal(r.ok, true)
    assert.equal(r.pos, 10)
  })

  it('advances without tokens in silent mode', function () {
    const r = run('&#123;', true)
    assert.equal(r.ok, true)
    assert.equal(r.pos, 6)
    assert.equal(r.tokens.length, 0)
  })

  it('leaves 8-digit, empty and non-ASCII-digit entities literal', function () {
    assert.equal(md.renderInline('&#12345678;'), '&amp;#12345678;')
    assert.equal(md.renderInline('&#;'), '&amp;#;')
    assert.equal(md.renderInline('&#\u0661\u0662\u0663;'), '&amp;#\u0661\u0662\u0663;')
    assert.equal(run('&#12345678;').ok, false)
    assert.equal(run('&#;').ok, false)
    assert.equal(run('&#\u0661\u0662\u0663;').ok, false)
    assert.equal(run('&#\u0661\u0662\u0663;').pos, 0)
  })
})
