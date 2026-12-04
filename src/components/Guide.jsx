import { useState } from 'react'
import { SITUATIONS } from '../data.js'
import PasswordCheck from './PasswordCheck.jsx'

export default function Guide() {
  const [active, setActive] = useState(SITUATIONS[0].id)
  const current = SITUATIONS.find((s) => s.id === active)
  return (
    <>
      <div className="chips">
        {SITUATIONS.map((s) => (
          <button key={s.id} className={'chip' + (active === s.id ? ' on' : '')} onClick={() => setActive(s.id)}>{s.title}</button>
        ))}
      </div>
      <div className="box">
        <h3>{current.title}</h3>
        <ol>{current.steps.map((t) => <li key={t}>{t}</li>)}</ol>
      </div>
      <PasswordCheck />
    </>
  )
}
