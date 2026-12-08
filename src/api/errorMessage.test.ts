import { AxiosError, AxiosHeaders } from 'axios'
import { describe, expect, it } from 'vitest'
import { getErrorMessage, NOT_FOUND_MESSAGE } from './errorMessage'

/** Returns Axios error as if TVmaze answered with this HTTP status. */
function httpError(status: number) {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('Request failed', AxiosError.ERR_BAD_RESPONSE, config, undefined, {
    status, statusText: '', data: null, headers: {}, config,
  })
}

describe('getErrorMessage', () => {
  it('404 → the series does not exist', () => {
    expect(getErrorMessage(httpError(404))).toBe(NOT_FOUND_MESSAGE)
  })

  it('429 → too many requests', () => {
    expect(getErrorMessage(httpError(429))).toMatch(/too many requests/i)
  })

  it('a timed-out request → TVmaze took too long', () => {
    expect(getErrorMessage(new AxiosError('timeout', AxiosError.ETIMEDOUT))).toMatch(/took too long/i)
  })
})
