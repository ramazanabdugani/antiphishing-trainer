import { useState } from 'react'
import { passwordScore } from '../utils/analyzers.js'

export default function PasswordCheck() {
  const [pass, setPass] = useState('')
  const r = passwordScore(pass)
  return (
    <div className="box">
      <h3 className="lab">Проверка пароля</h3>
      <p className="muted">Пароль проверяется в браузере и нигде не сохраняется. Реальные пароли лучше не вводить, проверяйте похожие.</p>
      <label htmlFor="pw">Пароль</label>
      <input id="pw" type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="off" />
      {pass && (
        <>
          <div className="bar"><i style={{ width: (r.s / 5) * 100 + '%' }} /></div>
          <p><b>{r.label}</b></p>
          <ul>{r.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </>
      )}
    </div>
  )
}
