import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import Ruler from '../../src/ruler.ts'

describe('Ruler alt chain membership', function () {
  it('should include only enabled rules whose alt list contains the chain', function () {
    const ruler = new Ruler()

    function a () { return 'A' }
    function b () { return 'B' }
    function c () { return 'C' }
    function d () { return 'D' }

    ruler.push('a', a, { alt: ['paragraph'] })
    ruler.push('b', b, { alt: [] })
    ruler.push('c', c, { alt: ['paragraph'] })
    ruler.push('d', d, { alt: ['list', 'paragraph'] })
    ruler.disable('c')

    assert.deepStrictEqual(ruler.getRules('paragraph'), [a, d])
    assert.deepStrictEqual(ruler.getRules('list'), [d])
    assert.deepStrictEqual(ruler.getRules(''), [a, b, d])
    assert.deepStrictEqual(ruler.getRules('missing'), [])
  })
})
