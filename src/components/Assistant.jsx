import { useState } from 'react'
import { assistantReply } from '../utils/analyzers.js'

export default function Assistant() {
  const [messages, setMessages] = useState([
    { id: 1, who: 'bot', text: 'Здравствуйте! Опишите ситуацию или вставьте текст сообщения, и я подскажу, что делать. Например: «Мне позвонили из банка и просят назвать код из SMS».' },
  ])
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (input.trim().length < 3) return setError('Напишите хотя бы несколько слов.')
    setError('')
    const id = messages.length + 1
    setMessages([...messages, { id, who: 'me', text: input.trim() }, { id: id + 1, who: 'bot', text: assistantReply(input) }])
    setInput('')
  }

  return (
    <div className="box">
      <p className="muted">Помощник работает по правилам прямо в браузере. Это не нейросеть: ваш текст никуда не отправляется.</p>
      <div className="chat" aria-live="polite">
        {messages.map((m) => <p key={m.id} className={'bubble ' + m.who}>{m.text}</p>)}
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="row">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Опишите ситуацию…" aria-label="Ваше сообщение" aria-invalid={!!error} />
          <button className="btn" type="submit">Отправить</button>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
      </form>
    </div>
  )
}
