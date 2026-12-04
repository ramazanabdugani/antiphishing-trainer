import { useState } from 'react'
import { analyzeMessage } from '../utils/analyzers.js'
import RiskBox from './RiskBox.jsx'

// props: onAnalyze (сообщает App, что сообщение проверено)
export default function MessageAnalyzer({ onAnalyze }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim().length < 10) { setResult(null); return setError('Вставьте текст сообщения (минимум 10 символов).') }
    setError('')
    setResult(analyzeMessage(text))
    onAnalyze()
  }

  return (
    <form className="box" onSubmit={handleSubmit} noValidate>
      <p className="muted">Вставьте SMS, сообщение из WhatsApp или текст письма. Мы найдём признаки обмана.</p>
      <label htmlFor="msg">Текст сообщения</label>
      <textarea id="msg" rows="6" value={text} onChange={(e) => setText(e.target.value)} aria-invalid={!!error}
        placeholder="Ваш аккаунт заблокирован! Срочно сообщите код из SMS…" />
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" type="submit">Анализировать</button>
      {result && <RiskBox level={result.level} found={result.found} />}
    </form>
  )
}
