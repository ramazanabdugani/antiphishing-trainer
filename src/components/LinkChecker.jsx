import { useState } from 'react'

const WORDS = ['login', 'verify', 'secure', 'update', 'confirm', 'account', 'bank']
const SHORT = ['bit.ly', 'tinyurl.com', 't.co', 'cutt.ly']

function analyze(raw) {
  const url = new URL(raw.includes('://') ? raw.trim() : 'http://' + raw.trim())
  const host = url.hostname
  const found = []
  if (url.protocol === 'http:') found.push('Нет защищённого соединения (http вместо https)')
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) found.push('Вместо домена указан IP-адрес')
  if (url.username) found.push('В адресе есть «@»: настоящий хост скрыт после него')
  if (host.includes('xn--')) found.push('Домен в punycode: может подделывать похожие буквы')
  if (host.split('.').length > 4) found.push('Слишком много поддоменов')
  if ((host.match(/-/g) || []).length >= 2) found.push('Много дефисов в домене')
  if (SHORT.includes(host)) found.push('Сокращатель ссылок скрывает реальный адрес')
  const w = WORDS.filter((x) => host.includes(x))
  if (w.length) found.push('Подозрительные слова в домене: ' + w.join(', '))
  return { host, found }
}

export default function LinkChecker() {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setResult(null)
    if (!value.trim()) return setError('Вставьте ссылку для проверки.')
    try {
      setResult(analyze(value))
      setError('')
    } catch {
      setError('Это не похоже на адрес сайта. Пример: https://example.com/page')
    }
  }

  const level = result ? (result.found.length >= 3 ? 'Высокий риск' : result.found.length ? 'Есть подозрения' : 'Явных признаков нет') : ''

  return (
    <form className="box lc" onSubmit={handleSubmit} noValidate>
      <h3 className="lab">Анализ ссылки</h3>
      <p className="muted">Проверка идёт только в браузере, по адресу. В сеть ссылка не отправляется.</p>
      <label htmlFor="url">Ссылка</label>
      <input id="url" value={value} onChange={(e) => setValue(e.target.value)} placeholder="http://primerbank-secure-login.example/verify" />
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" type="submit">Проверить</button>
      {result && (
        <div className="result" role="status">
          <h3>{level}</h3>
          <p>Домен: <b>{result.host}</b></p>
          <ul>{result.found.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="muted">Отсутствие признаков не гарантирует безопасность.</p>
        </div>
      )}
    </form>
  )
}
