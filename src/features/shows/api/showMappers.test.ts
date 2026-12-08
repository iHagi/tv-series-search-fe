import { describe, expect, it } from 'vitest'
import { createTvMazeShow } from '../../../test/testData'
import { toShowDetails, toShowSummary } from './showMappers'

describe('toShowSummary', () => {
  it('maps the fields the result list shows', () => {
    expect(toShowSummary(createTvMazeShow())).toEqual({
      id: 1,
      name: 'Night Harbour',
      imageUrl: 'https://images.example.com/medium/1.jpg',
      premieredYear: 2014,
      rating: 7.9,
      genres: ['Drama', 'Mystery'],
    })
  })

  it('uses null for a missing image, rating and premiere date', () => {
    const summary = toShowSummary(createTvMazeShow({ image: null, rating: { average: null }, premiered: null }))

    expect(summary.imageUrl).toBeNull()
    expect(summary.rating).toBeNull()
    expect(summary.premieredYear).toBeNull()
  })

})

describe('toShowDetails', () => {
  it('turns the HTML summary into plain text', () => {
    const details = toShowDetails(createTvMazeShow({ summary: '<p>A <b>bold</b> plan.</p>' }))

    expect(details.summary).toBe('A bold plan.')
  })

  it('uses null for an empty or missing summary', () => {
    expect(toShowDetails(createTvMazeShow({ summary: '<p></p>' })).summary).toBeNull()
    expect(toShowDetails(createTvMazeShow({ summary: null })).summary).toBeNull()
  })

  it('falls back from the network to the web channel for the broadcaster', () => {
    const streamed = createTvMazeShow({ network: null, webChannel: { name: 'Example Stream' } })
    const neither = createTvMazeShow({ network: null, webChannel: null })

    expect(toShowDetails(streamed).broadcaster).toBe('Example Stream')
    expect(toShowDetails(neither).broadcaster).toBeNull()
  })
})
