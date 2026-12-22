import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

describe('Renderer fence rule <pre prefix check (pin)', function () {
  it('returns highlighter output verbatim plus newline when it starts with <pre', function () {
    const md = markdownit({
      highlight: (str, lang) => `<pre class="hl-${lang}"><code>${str}</code></pre>`
    })
    assert.equal(
      md.render('```js\nx\n```\n'),
      '<pre class="hl-js"><code>x\n</code></pre>\n'
    )
  })

  it('wraps highlighter output that only contains <pre later on', function () {
    const md = markdownit({ highlight: () => 'a<pre>b' })
    assert.equal(
      md.render('```js\nx\n```\n'),
      '<pre><code class="language-js">a<pre>b</code></pre>\n'
    )
  })

  it('wraps plain highlighter text with the language class', function () {
    const md = markdownit({ highlight: str => str.toUpperCase() })
    assert.equal(
      md.render('```js\nx\n```\n'),
      '<pre><code class="language-js">X\n</code></pre>\n'
    )
  })

  it('falls back to escaped content when the highlighter returns an empty string', function () {
    const md = markdownit({ highlight: () => '' })
    assert.equal(
      md.render('```js\n<a>\n```\n'),
      '<pre><code class="language-js">&lt;a&gt;\n</code></pre>\n'
    )
  })

  it('wraps escaped content when there is no highlight option', function () {
    const md = markdownit()
    assert.equal(
      md.render('```js\n<pre>\n```\n'),
      '<pre><code class="language-js">&lt;pre&gt;\n</code></pre>\n'
    )
    assert.equal(md.render('```\nx\n```\n'), '<pre><code>x\n</code></pre>\n')
  })
})
