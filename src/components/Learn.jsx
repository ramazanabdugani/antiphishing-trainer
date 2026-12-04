import { useState } from 'react'
import Tips from './Tips.jsx'

// props: articles (материалы базы знаний)
export default function Learn({ articles }) {
  const [open, setOpen] = useState(null) // id открытой статьи
  return (
    <>
      <h3 className="lab">База знаний</h3>
      {articles.map((a) => (
        <div key={a.id} className="box acc">
          <button onClick={() => setOpen(open === a.id ? null : a.id)} aria-expanded={open === a.id}>
            <b>{a.title}</b><span>{open === a.id ? '−' : '+'}</span>
          </button>
          {open === a.id && <p className="muted">{a.text}</p>}
        </div>
      ))}
      <h3 className="lab" style={{ marginTop: 28 }}>Памятка</h3>
      <Tips />
    </>
  )
}
