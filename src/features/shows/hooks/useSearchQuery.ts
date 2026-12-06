import {type SubmitEvent } from 'react'

export interface SearchQuery {
  inputValue: string
  query: string
  onChange: (text: string) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}


export function useSearchQuery(): SearchQuery {
    return {
        inputValue: '',
        query: '',
        onChange: () => {},
        onSubmit: () => {},
    }
}
