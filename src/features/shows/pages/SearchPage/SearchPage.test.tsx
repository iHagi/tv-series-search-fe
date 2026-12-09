import { act, screen } from '@testing-library/react'
import { delay } from 'msw'
import { http, HttpResponse } from 'msw/http'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { server } from '../../../../test/server'
import { renderApp } from '../../../../test/renderApp'
import { createTvMazeShow } from '../../../../test/testData'
import { SLOW_REQUEST_MS } from '../../hooks/useSlowRequest'

describe('SearchPage', () => {
  afterEach(() => vi.useRealTimers())

  it('shows a hint and sends no request before anything is typed', () => {
    // Act
    renderApp('/')

    // Assert
    expect(screen.getByText('Start typing to find your favorite TV series.')).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'Search results' })).not.toBeInTheDocument()
  })

  it('shows the results of one request after a burst of typing', async () => {
    // Arrange
    const searchedFor: (string | null)[] = []
    server.use(
      http.get(SEARCH_URL, ({ request }) => {
        searchedFor.push(new URL(request.url).searchParams.get('q'))
        return HttpResponse.json(searchResults)
      }),
    )
    const { user } = renderApp('/')

    // Act
    await user.type(screen.getByLabelText('Search for TV series by name'), 'office')

    // Assert
    expect(await screen.findByRole('heading', { name: 'The office' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Vampire diaries' })).toBeInTheDocument()
    expect(searchedFor).toEqual(['office'])
  })

  it('shows an error and recovers when the user tries again', async () => {
    // Arrange: the first request fails, the next one succeeds
    server.use(
      http.get(SEARCH_URL, () => new HttpResponse(null, { status: 500 }), { once: true }),
      http.get(SEARCH_URL, () => HttpResponse.json(searchResults)),
    )
    const { user } = renderApp('/?q=office')
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Please try again.')

    // Act
    await user.click(screen.getByRole('button', { name: 'Try again' }))

    // Assert
    expect(await screen.findByRole('heading', { name: 'The office' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('warns about a slow connection once the search runs for SLOW_REQUEST_MS', async () => {
    // Arrange
    vi.useFakeTimers({ shouldAdvanceTime: true })
    server.use(
      http.get(SEARCH_URL, async () => {
        await delay('infinite')
      }),
    )
    renderApp('/?q=office')
    expect(await screen.findByRole('status')).toHaveTextContent('Loading…')

    // Act
    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS))

    // Assert
    expect(screen.getByRole('status')).toHaveTextContent('This is taking longer than usual.')
  })
})

/*======================= Test data =========================*/
const SEARCH_URL = 'https://api.tvmaze.com/search/shows'

const searchResults = [
  { score: 1, show: createTvMazeShow({ id: 1, name: 'The office' }) },
  { score: 0.8, show: createTvMazeShow({ id: 2, name: 'Vampire diaries' }) },
]