import { useState } from 'react'
import { analyzeUrl } from '../utils/analyzers.js'
import RiskBox from './RiskBox.jsx'
import QrScanner from './QrScanner.jsx'

// props: onCheck (сообщает App, что ссылка проверена)
export default function LinkScanner({ onCheck }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  function check(text) {
    if (!text.trim()) { setResult(null); return setError('Вставьте ссылку для проверки.') }
    try {
      setResult(analyzeUrl(text))
      setError('')
      onCheck()
    } catch {
      setResult(null)
      setError('Это не похоже на адрес сайта. Пример: https://example.com/page')
    }
  }

  function handleSubmit(e) { e.preventDefault(); check(value) }
  function fromQr(text) { setValue(text); check(text) }

  return (
    <>
      <form className="box" onSubmit={handleSubmit} noValidate>
        <h3 className="lab">URL Scanner</h3>
        <p className="muted">Проверка идёт в браузере, ссылка никуда не отправляется.</p>
        <label htmlFor="url">Ссылка</label>
        <input id="url" value={value} onChange={(e) => setValue(e.target.value)} placeholder="http://primerbank-secure-login.example/verify" aria-invalid={!!error} />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" type="submit">Проверить</button>
        {result && <><p>Домен: <b>{result.host}</b></p><RiskBox level={result.level} found={result.found} /></>}
      </form>
      <QrScanner onDecoded={fromQr} />
    </>
  )
}
