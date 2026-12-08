import axios from 'axios';

export const TV_MAZE_BASE_URL = 'https://api.tvmaze.com'

/** Requests slower than this fail with a timeout error instead of hanging. */
export const REQUEST_TIMEOUT_MS = 15_000

export const tvMazeClient = axios.create({
  baseURL: TV_MAZE_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  // Gives timeouts their own error code - ETIMEDOUT
  transitional: { clarifyTimeoutError: true },
});