import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw/http'
import { describe, expect, it } from 'vitest'
import { NOT_FOUND_MESSAGE } from '../../../../api/errorMessage'
import { server } from '../../../../test/server'
import { renderApp } from '../../../../test/renderApp'
import { createTvMazeShow } from '../../../../test/testData'

describe('ShowDetailsPage', () => {
  it('loads the series from the URL alone', async () => {
    // Arrange
    server.use(http.get(SHOW_URL, () => HttpResponse.json(theOffice)))

    // Act
    renderApp('/shows/1')

    // Assert
    expect(await screen.findByRole('heading', { level: 1, name: 'The office' })).toBeInTheDocument()
    expect(screen.getByText('9 March 2014')).toBeInTheDocument()
    expect(screen.getByText('Example Network')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '← Back to search' })).toHaveAttribute('href', '/')
  })

  it('tells the user when the series does not exist', async () => {
    // Arrange
    server.use(http.get(SHOW_URL, () => new HttpResponse(null, { status: 404 })))

    // Act
    renderApp('/shows/999999')

    // Assert
    expect(await screen.findByRole('alert')).toHaveTextContent(NOT_FOUND_MESSAGE)
  })

  it('rejects an invalid id without calling TVmaze', () => {
    // Act
    renderApp('/shows/abc')

    // Assert
    expect(screen.getByRole('alert')).toHaveTextContent(NOT_FOUND_MESSAGE)
    expect(screen.queryByText('Loading…')).not.toBeInTheDocument()
  })

  it('shows an error and recovers when the user tries again', async () => {
    // Arrange: the first request fails, the next one succeeds
    server.use(
      http.get(SHOW_URL, () => new HttpResponse(null, { status: 500 }), { once: true }),
      http.get(SHOW_URL, () => HttpResponse.json(theOffice)),
    )
    const { user } = renderApp('/shows/1')
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Please try again.')

    // Act
    await user.click(screen.getByRole('button', { name: 'Try again' }))

    // Assert
    expect(await screen.findByRole('heading', { level: 1, name: 'The office' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

/*======================= Test data =========================*/
const SHOW_URL = 'https://api.tvmaze.com/shows/:id'

const theOffice = createTvMazeShow({
  id: 1,
  name: 'The office',
  summary: '<p>A paper company <b>office</b> where nothing ever gets done.</p>',
})
