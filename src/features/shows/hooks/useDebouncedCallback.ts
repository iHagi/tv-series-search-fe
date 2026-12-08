import { useEffect, useRef } from 'react'

/** Calls 'callback' only after 'delayMs' with no new call. 'cancel' drops a pending call. */
export function useDebouncedCallback<T>(callback: (value: T) => void, delayMs: number) {
  // The timer id must survive re-renders without causing one.
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // On unmount, drop a pending call so it cannot fire after the user has left the page.
  useEffect(() => () => clearTimeout(timer.current), [])

  const cancel = () => clearTimeout(timer.current)

  const run = (value: T) => {
    cancel()
    timer.current = setTimeout(() => callback(value), delayMs)
  }

  return { run, cancel }
}
