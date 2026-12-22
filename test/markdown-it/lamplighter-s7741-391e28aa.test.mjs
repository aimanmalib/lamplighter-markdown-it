import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import StateInline from '../../src/rules_inline/state_inline.ts'

function makeState (src) {
  const md = markdownit()
  return { md, state: new StateInline(src, md, {}, []) }
}

describe('ParserInline.skipToken cache (pin)', function () {
  const md = markdownit()

  it('renders nested link labels and plain text', function () {
    assert.equal(md.render('[[foo](bar)](baz)'), '<p>[<a href="bar">foo</a>](baz)</p>\n')
    assert.equal(md.render('[a [b] c](d)'), '<p><a href="d">a [b] c</a></p>\n')
    assert.equal(md.render('plain text'), '<p>plain text</p>\n')
  })

  it('cache miss runs rules and stores the result', function () {
    const { md, state } = makeState('abc *x*')
    md.inline.skipToken(state)
    assert.equal(state.pos, 4)
    assert.equal(state.cache[0], 4)
  })

  it('cache hit returns the cached position', function () {
    const { md, state } = makeState('abc *x*')
    md.inline.skipToken(state)
    state.pos = 0
    md.inline.skipToken(state)
    assert.equal(state.pos, 4)

    const seeded = makeState('abc').state
    seeded.cache[0] = 2
    md.inline.skipToken(seeded)
    assert.equal(seeded.pos, 2)

    const zero = makeState('abc').state
    zero.pos = 1
    zero.cache[1] = 0
    md.inline.skipToken(zero)
    assert.equal(zero.pos, 0)
  })
})
