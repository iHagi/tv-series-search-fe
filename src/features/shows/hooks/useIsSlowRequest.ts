import { useEffect, useState } from 'react'

// After this time the UI tells the user the connection seems slow.
export const SLOW_REQUEST_MS = 3_000

/** When 'requestKey' has been running for SLOW_REQUEST_MS result is true.*/
export function useIsSlowRequest(requestKey: string | null): boolean {
  // Remembers which request went slow, so switching to a new one never shows the old flag.
  const [slowKey, setSlowKey] = useState<string | null>(null)

  useEffect(() => {
    if (requestKey === null) return

    const timer = setTimeout(() => setSlowKey(requestKey), SLOW_REQUEST_MS)

    return () => {
      clearTimeout(timer)
      setSlowKey(null)
    }
  }, [requestKey])

  return requestKey !== null && slowKey === requestKey
}
