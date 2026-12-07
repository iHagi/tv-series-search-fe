import { QueryClient } from '@tanstack/react-query'

const STALE_TIME_MS = 5 * 60_000

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        networkMode: 'always',
        staleTime: STALE_TIME_MS,
      },
    },
  })
}
