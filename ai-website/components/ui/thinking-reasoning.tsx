'use client'
import { useEffect, useRef, useState } from 'react'

export function ThinkingReasoning({ text, done, seconds }: { text: string; done: boolean; seconds: number }) {
  const [open, setOpen] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const expanded = !!text && (!done || open)
  useEffect(() => {
    if (!done && view.current) view.current.scrollTop = view.current.scrollHeight
  }, [text, done])

  return (
    <div className="trr-root">
      <button type="button" className={'trr-header' + (done && text ? ' trr-clickable' : '')} aria-expanded={expanded} onClick={() => done && setOpen(!open)}>
        {done ? (
          <span><span className="trr-verb">Thought</span> for {seconds}s</span>
        ) : (
          <span className="trr-shimmer">Thinking…</span>
        )}
        {done && text && (
          <svg className="trr-chevron" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
            <path d="m4.5 15.75 7.5-7.5 7.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <div className={'trr-collapsible' + (expanded ? '' : ' trr-collapsed')}>
        <div className="trr-inner">
          <div ref={view} className="trr-viewport">
            <div className="trr-stream">
              {text.replace(/\*\*/g, '').split(/\n{2,}/).filter(Boolean).map((p, i) => <p key={i} className="trr-sentence">{p}</p>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ThinkingReasoning
