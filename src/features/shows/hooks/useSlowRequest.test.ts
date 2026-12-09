import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SLOW_REQUEST_MS, useSlowRequest } from './useSlowRequest'

describe('useSlowRequest', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('turns on only once a request has run for SLOW_REQUEST_MS', () => {
    // Arrange
    const { result } = renderHook(() => useSlowRequest('friends'))

    // Act: 1 ms short of the limit
    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS - 1))

    // Assert: not slow yet
    expect(result.current).toBe(false)

    // Act: the limit is reached
    act(() => vi.advanceTimersByTime(1))

    // Assert
    expect(result.current).toBe(true)
  })

  it('stays off when there is no request', () => {
    // Arrange
    const { result } = renderHook(() => useSlowRequest(null))

    // Act
    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS))

    // Assert
    expect(result.current).toBe(false)
  })

  it('turns off when the request finishes', () => {
    // Arrange: a request that has already gone slow
    const { result, rerender } = renderHook(({ key }) => useSlowRequest(key), {
      initialProps: { key: 'friends' as string | null },
    })
    act(() => vi.advanceTimersByTime(SLOW_REQUEST_MS))

    // Act: the request finishes
    rerender({ key: null })

    // Assert
    expect(result.current).toBe(false)
  })
})