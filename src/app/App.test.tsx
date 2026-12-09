import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw/http'
import { describe, expect, it } from 'vitest'
import { server } from '../test/server'
import { renderApp } from '../test/renderApp'
import { createTvMazeShow } from '../test/testData'

describe('App', () => {
  it('opens a result and goes back to the same search', async () => {
    // Arrange
    server.use(
      http.get(SEARCH_URL, () => HttpResponse.json([{ score: 1, show: theOffice }])),
      http.get(SHOW_URL, () => HttpResponse.json(theOffice)),
    )
    const { user } = renderApp('/')
    await user.type(screen.getByLabelText('Search for TV series by name'), 'office')
    const result = await screen.findByRole('link', { name: /The office/ })

    // Act
    await user.click(result)

    // Assert: the details page
    expect(await screen.findByRole('heading', { level: 1, name: 'The office' })).toBeInTheDocument()

    // Act: go back
    await user.click(screen.getByRole('link', { name: '← Back to search' }))

    // Assert
    expect(screen.getByLabelText('Search for TV series by name')).toHaveValue('office')
    expect(await screen.findByRole('heading', { name: 'The office' })).toBeInTheDocument()
  })
})

/*======================= Test data =========================*/
const SEARCH_URL = 'https://api.tvmaze.com/search/shows'
const SHOW_URL = 'https://api.tvmaze.com/shows/:id'

const theOffice = createTvMazeShow({ id: 1, name: 'The office' })
