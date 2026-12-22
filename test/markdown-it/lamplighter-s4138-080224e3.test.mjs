import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'
import linkify from '../../src/rules_core/linkify.ts'

function makeMd () {
  const md = markdownit({ linkify: true })
  md.linkify.set({ fuzzyLink: true })
  return md
}

function inlineChildren (md, src) {
  const tokens = md.parse(src, {})
  return tokens.filter(t => t.type === 'inline').flatMap(t => t.children)
}

function simplify (children) {
  return children.map(t => {
    const out = [t.type, t.content, t.level]
    if (t.type === 'link_open') out.push(t.attrGet('href'), t.markup, t.info)
    if (t.type === 'link_close') out.push(t.markup, t.info)
    return out
  })
}

describe('core linkify link loop (pin)', function () {
  it('is the registered core rule', function () {
    const md = markdownit()
    const rule = md.core.ruler.__rules__.find(r => r.name === 'linkify')
    assert.equal(rule.fn, linkify)
  })

  it('splits text with several links of each schema kind', function () {
    const md = makeMd()
    const src = 'see example.com and mailto:a@b.com and c@d.com and http://x.org end'
    assert.deepEqual(simplify(inlineChildren(md, src)), [
      ['text', 'see ', 0],
      ['link_open', '', 0, 'http://example.com', 'linkify', 'auto'],
      ['text', 'example.com', 1],
      ['link_close', '', 0, 'linkify', 'auto'],
      ['text', ' and ', 0],
      ['link_open', '', 0, 'mailto:a@b.com', 'linkify', 'auto'],
      ['text', 'mailto:a@b.com', 1],
      ['link_close', '', 0, 'linkify', 'auto'],
      ['text', ' and ', 0],
      ['link_open', '', 0, 'mailto:c@d.com', 'linkify', 'auto'],
      ['text', 'c@d.com', 1],
      ['link_close', '', 0, 'linkify', 'auto'],
      ['text', ' and ', 0],
      ['link_open', '', 0, 'http://x.org', 'linkify', 'auto'],
      ['text', 'http://x.org', 1],
      ['link_close', '', 0, 'linkify', 'auto'],
      ['text', ' end', 0]
    ])
  })

  it('keeps nested levels inside emphasis and omits trailing text when the link ends the string', function () {
    const md = makeMd()
    assert.deepEqual(simplify(inlineChildren(md, '*go x.org*')), [
      ['em_open', '', 0],
      ['text', 'go ', 1],
      ['link_open', '', 1, 'http://x.org', 'linkify', 'auto'],
      ['text', 'x.org', 2],
      ['link_close', '', 1, 'linkify', 'auto'],
      ['em_close', '', 0]
    ])
  })

  it('skips links rejected by validateLink without advancing the position', function () {
    const md = makeMd()
    md.validateLink = url => !url.includes('bad')
    const src = 'a bad.com b good.com c'
    assert.deepEqual(simplify(inlineChildren(md, src)), [
      ['text', 'a bad.com b ', 0],
      ['link_open', '', 0, 'http://good.com', 'linkify', 'auto'],
      ['text', 'good.com', 1],
      ['link_close', '', 0, 'linkify', 'auto'],
      ['text', ' c', 0]
    ])
    assert.equal(md.render('only bad.com here'), '<p>only bad.com here</p>\n')
  })

  it('drops a leading link after an escape sequence but keeps later links', function () {
    const md = makeMd()
    assert.equal(
      md.render('http\\://example.com and x.org'),
      '<p>http://example.com and <a href="http://x.org">x.org</a></p>\n'
    )
    assert.equal(
      md.render('http\\://example.com/'),
      '<p>http://example.com/</p>\n'
    )
  })
})
