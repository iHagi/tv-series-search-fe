import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDebouncedCallback } from './useDebouncedCallback'

describe('useDebouncedCallback', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('calls once, with the last value, after a burst of calls', () => {
    // Arrange
    const callback = vi.fn()
    const { result } = renderHook(() => useDebouncedCallback(callback, 300))

    // Act: a burst of calls, then 1 ms short of the delay
    result.current.run('f')
    result.current.run('fr')
    result.current.run('fri')
    vi.advanceTimersByTime(299)

    // Assert: nothing yet
    expect(callback).not.toHaveBeenCalled()

    // Act: the delay is reached
    vi.advanceTimersByTime(1)

    // Assert
    expect(callback).toHaveBeenCalledExactlyOnceWith('fri')
  })

  it('drops a pending call on cancel', () => {
    // Arrange
    const callback = vi.fn()
    const { result } = renderHook(() => useDebouncedCallback(callback, 300))

    // Act
    result.current.run('friends')
    result.current.cancel()
    vi.advanceTimersByTime(300)

    // Assert
    expect(callback).not.toHaveBeenCalled()
  })

  it('drops a pending call when the component unmounts', () => {
    // Arrange
    const callback = vi.fn()
    const { result, unmount } = renderHook(() => useDebouncedCallback(callback, 300))

    // Act
    result.current.run('friends')
    unmount()
    vi.advanceTimersByTime(300)

    // Assert
    expect(callback).not.toHaveBeenCalled()
  })
})
