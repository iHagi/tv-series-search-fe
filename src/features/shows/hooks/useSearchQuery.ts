import { useState, type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router'
import { useDebouncedCallback } from './useDebouncedCallback'

// Pause in typing before a search runs, so we do not send a request per keystroke
export const SEARCH_DEBOUNCE_MS = 500

// URL parameter holding the search, e.g. /?q=office. Keeps Back and shared links working.
const QUERY_PARAM = 'q'

export interface SearchQuery {
  inputValue: string
  query: string
  onChange: (text: string) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

export function useSearchQuery(): SearchQuery {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get(QUERY_PARAM) ?? ''
  // Seeded from the URL once, typing lives here until it is committed to the URL.
  const [inputValue, setInputValue] = useState(urlQuery)

  // Replaces the history entry, so every pause in typing does not become a Back step.
  const commitQuery = (text: string) => {
    setSearchParams(text.trim() ? { [QUERY_PARAM]: text } : {}, { replace: true })
  }

  const debouncedCommit = useDebouncedCallback(commitQuery, SEARCH_DEBOUNCE_MS)

  const onChange = (text: string) => {
    setInputValue(text)
    debouncedCommit.run(text)
  }

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Dropping the pending delayed search.
    debouncedCommit.cancel()
    commitQuery(inputValue)
  }

  return { inputValue, query: urlQuery.trim(), onChange, onSubmit }
}