import { describe, expect, it } from 'vitest'
import { assertEmbeddingDimension, buildEmbeddingText } from './generate-helpers'

describe('buildEmbeddingText', () => {
  it('trims and joins the property title and description', () => {
    expect(
      buildEmbeddingText({
        title: '  Sunny home  ',
        description: '  Near parks and transit. ',
      }),
    ).toBe('Sunny home\n\nNear parks and transit.')
  })

  it('returns an empty string when both fields are blank', () => {
    expect(buildEmbeddingText({ title: '  ', description: '\n' })).toBe('')
  })
})

describe('assertEmbeddingDimension', () => {
  it('accepts a correctly sized vector of finite numbers', () => {
    expect(assertEmbeddingDimension([0.1, -0.2], 2)).toBe(true)
  })

  it('rejects vectors with the wrong size or non-finite values', () => {
    expect(assertEmbeddingDimension([0.1], 2)).toBe(false)
    expect(assertEmbeddingDimension([0.1, Number.NaN], 2)).toBe(false)
    expect(assertEmbeddingDimension([0.1, Number.POSITIVE_INFINITY], 2)).toBe(false)
  })
})
