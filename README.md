# TV Series Search Assignment

Search for TV series and read about them, using the free public [TVmaze API](https://www.tvmaze.com/api).
Built with React and TypeScript as a home assignment.

- **Search** (`/`): type a series name and the results appear after a short pause in typing; Enter
  searches at once. The search is kept in the URL (`/?q=office`), so it can be shared, and coming back
  from a series shows the same search again.
- **Series details** (`/shows/:id`): poster, rating, summary and key facts (status, dates, broadcaster,
  language, runtime, genres). The link works on its own: open or refresh it and the series loads by id.

The user always gets feedback: "Loading…" straight away, a "taking longer than usual" message after
3 seconds, and plain-language errors with a **Try again** button (no connection, timeout, series not
found, too many requests). A search with no results and a series with missing data have their own states.
The layout is responsive and works on phone and desktop widths.

## How to run it

Requires **Node.js 22.12+ or 24+** and npm. No API key or configuration is needed.

```bash
git clone <this repository>
cd tv-series-search-fe
npm install
npm run dev          # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run tests` | Run all tests once |
| `npm run lint` | ESLint |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build at http://localhost:4173 |

## Libraries used

| Library | Used for | Why |
|---|---|---|
| React 19 + TypeScript | UI | Required by the assignment. |
| Vite | Dev server and build | Fast, minimal config and the test runner shares it. |
| React Router 7 | The two views and their URLs | Real, shareable URLs such as `/shows/82`, so a series link works on its own. |
| TanStack Query 5 | Fetching and caching API data | Handles loading/error state and caches results for 5 minutes, so going back to a search is instant. Each request gets a built-in `AbortSignal`, which is passed on to Axios: when a new search starts before the previous one has answered, or the user leaves the page, the outdated request is cancelled instead of running on in the background. |
| Axios | HTTP requests to TVmaze | Treats error statuses as errors and has a built-in timeout (15 s). A plain HTTP client, not a TVmaze client library, as the assignment requires. |
| CSS Modules | Styling | No extra dependency; styles are scoped per component. |
| Vitest + React Testing Library + user-event | Tests | Vitest reuses the Vite config; tests interact with the app the way a user does. |
| MSW (Mock Service Worker) | Fake TVmaze in tests | Mocks at the network level, so tests run the real Axios client and error handling; no test calls the real API. |

## How it is built

```
src/
  api/              Axios client for TVmaze, TanStack Query client, user-facing error messages
  app/              App shell and routes
  features/shows/
    api/            Requests, and mapping TVmaze's JSON to the app's own types
    components/     ShowList, ShowCard, NotFoundPage
    hooks/          useSearchQuery (search in the URL, with debounce), useDebouncedCallback, useSlowRequest
    pages/          SearchPage, ShowDetailsPage (with ShowDetailsView)
    types/          TVmaze response types and the app's Show types
    utils/          Date formatting
  styles/           Global styles
  test/             Test setup, MSW server, test data, renderApp helper
```

Pages never see TVmaze's raw JSON: the mappers turn it into the app's types, strip the HTML from
summaries and use `null` for anything missing.

Two small hooks, written instead of adding a dependency:

- **`useDebouncedCallback`**: waits for a 500 ms pause in typing before searching, so a burst of
  typing sends one request instead of one per key. It also drops a pending search when the user presses Enter or leaves the page.
- **`useSlowRequest`**: shows a taking longer message once a request has run for 3 seconds.
  TanStack Query reports loading, but not *slow* loading, so this fills that gap. It tracks which
  request went slow, so starting a new search never shows the old warning.

## Tests

`npm run tests` runs everything against a fake TVmaze (MSW):

- **Unit:** data mapping, error messages, date formatting, the debounce and slow-request hooks.
- **Pages:** search (hint, results from one request per burst of typing, error and retry, slow
  connection) and details (direct URL, not found, invalid id, error and retry).
- **Navigation:** search → open a result → back to the same search.

## Time constraints, and what I would do with more time

The assignment suggests about 5 hours. I spent more than that, and still had to choose what to cover.
With more time I would:

- Add component tests for the loading and no-results states, and the not-found page (currently checked by hand).
- Add browser end-to-end tests (e.g. Playwright) against the production build, at phone and desktop widths and on a throttled or offline network.
- Show the cast, and a proper poster placeholder when a series has no image.
- Load more than TVmaze's first page of search results.

---
