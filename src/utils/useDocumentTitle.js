import { useEffect } from 'react'

export default function useDocumentTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} | Interview Prep Hub` : 'Interview Prep Hub — Ace Your Tech Interview'
    return () => { document.title = prev }
  }, [title])
}
