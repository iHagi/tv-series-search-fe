import { useState, type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router'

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
  const [inputValue, setInputValue] = useState(urlQuery)

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSearchParams(inputValue.trim() ? { [QUERY_PARAM]: inputValue } : {})
  }

  return { inputValue, query: urlQuery.trim(), onChange: setInputValue, onSubmit }
}