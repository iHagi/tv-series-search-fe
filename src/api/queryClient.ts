import { QueryClient } from '@tanstack/react-query'

// A cached result is reused when the user comes back.
const STALE_TIME_MS = 5 * 60_000

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // The user retries with "Try again", so an error shows straight away.
        retry: false,
        networkMode: 'always',
        staleTime: STALE_TIME_MS,
      },
    },
  })
}
