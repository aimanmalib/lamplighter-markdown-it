import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import MarkdownIt from '../../src/index.ts'

describe('MarkdownIt.enable (pin)', function () {
  it('throws for unknown rules', function () {
    const md = new MarkdownIt()
    assert.throws(
      () => md.enable(['sub_unknown']),
      (err) => err.message.includes('Failed to enable unknown rule(s): sub_unknown')
    )
  })

  it('lists only the unknown rules when mixed with known ones', function () {
    const md = new MarkdownIt()
    assert.throws(
      () => md.enable(['emphasis', 'nope']),
      (err) => err.message.endsWith('Failed to enable unknown rule(s): nope')
    )
  })

  it('returns the instance for a known rule', function () {
    const md = new MarkdownIt()
    assert.strictEqual(md.enable('emphasis'), md)
  })

  it('does not throw for unknown rules when ignoreInvalid is set', function () {
    const md = new MarkdownIt()
    assert.strictEqual(md.enable(['emphasis', 'nope'], true), md)
  })
})
