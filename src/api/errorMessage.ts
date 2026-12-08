import axios from 'axios'

export const NOT_FOUND_MESSAGE = "We couldn't find a TV series at this link."

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ETIMEDOUT') {
      return 'TVmaze took too long to answer. Please try again.'
    }
    if (!error.response) {
      return "We couldn't reach TVmaze. Check your internet connection and try again."
    }
    if (error.response.status === 404) return NOT_FOUND_MESSAGE

    if (error.response.status === 429) {
      return 'Too many requests in a short time. Wait a few seconds and try again.'
    }
  }
  return 'Something went wrong. Please try again.'
}
