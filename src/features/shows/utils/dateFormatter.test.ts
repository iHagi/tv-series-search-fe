import { describe, expect, it } from 'vitest'
import { formatDate } from './dateFormatter'

describe('formatDate', () => {
  it('formats an ISO date for people', () => {
    expect(formatDate('2012-04-15')).toBe('15 April 2012')
  })
})
