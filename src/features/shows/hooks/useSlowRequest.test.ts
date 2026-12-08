import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SLOW_REQUEST_MS, useSlowRequest } from './useSlowRequest'

describe('useSlowRequest', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('turns on only once a request has run for SLOW_REQUEST_MS', () => {
    const { result } = renderHook(() => useSlowRequest('friends'))

    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS - 1))
    expect(result.current).toBe(false)

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(true)
  })

  it('stays off when there is no request', () => {
    const { result } = renderHook(() => useSlowRequest(null))

    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS))
    expect(result.current).toBe(false)
  })

  it('turns off when the request finishes', () => {
    const { result, rerender } = renderHook(({ key }) => useSlowRequest(key), {
      initialProps: { key: 'friends' as string | null },
    })
    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS))

    rerender({ key: null })
    expect(result.current).toBe(false)
  })
})