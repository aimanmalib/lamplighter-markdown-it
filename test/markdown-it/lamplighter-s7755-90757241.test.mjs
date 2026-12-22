import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import markdownit from '../../src/index.ts'

const head = '<table>\n<thead>\n<tr>\n<th>a</th>\n<th>b</th>\n</tr>\n</thead>\n<tbody>\n'
const tail = '</tbody>\n</table>\n'

function row (x, y) {
  return '<tr>\n<td>' + x + '</td>\n<td>' + y + '</td>\n</tr>\n'
}

describe('table body row trailing empty column removal (pin)', function () {
  const md = markdownit()

  it('drops the trailing empty cell when a body row ends with a pipe', function () {
    assert.equal(
      md.render('| a | b |\n|---|---|\n| c | d |\n'),
      head + row('c', 'd') + tail
    )
  })

  it('keeps all cells when a body row has no trailing pipe', function () {
    assert.equal(
      md.render('| a | b |\n|---|---|\n| c | d\n'),
      head + row('c', 'd') + tail
    )
  })

  it('renders a body row of only a pipe as empty cells', function () {
    assert.equal(
      md.render('| a | b |\n|---|---|\n|\n'),
      head + row('', '') + tail
    )
  })

  it('handles mixed rows and an explicitly empty last cell', function () {
    assert.equal(
      md.render('| a | b |\n|---|---|\n| c | d |\n| e | f\n|\n| g | |\n'),
      head + row('c', 'd') + row('e', 'f') + row('', '') + row('g', '') + tail
    )
  })
})
