import { useEffect, useState } from 'react'

/* Types and deletes each role in turn. Screen readers get the full static list via aria-label. */
export default function Typewriter({ words, className = '' }) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) return
    const word = words[i % words.length]
    let delay = deleting ? 35 : 70
    if (!deleting && text === word) delay = 1800
    else if (deleting && text === '') delay = 350
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') { setDeleting(false); setI((n) => n + 1) }
      else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, reduced])

  return (
    <span className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {reduced ? words[0] : text}
        {!reduced && <span className="caret ml-0.5 inline-block w-[2px] translate-y-[2px] bg-accent">&nbsp;</span>}
      </span>
    </span>
  )
}
