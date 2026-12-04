import { useState } from 'react'
import { REPORT_TYPES, KNOWN_SEED } from '../data.js'

// props: reports, onStatus (подтвердить/отклонить), onAddArticle
export default function Admin({ reports, onStatus, onAddArticle }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const known = [...KNOWN_SEED, ...reports.filter((r) => r.status === 'confirmed')]

  function handleAdd(e) {
    e.preventDefault()
    if (title.trim().length < 3 || text.trim().length < 20) return setError('Заголовок от 3 символов, текст от 20.')
    setError('')
    onAddArticle({ id: 'u' + Date.now(), title: title.trim(), text: text.trim() })
    setTitle(''); setText('')
  }

  return (
    <>
      <p className="muted">Демо-панель без сервера и входа: данные живут, пока открыта страница. В настоящем проекте здесь нужна авторизация на сервере.</p>
      <div className="box">
        <h3 className="lab">Жалобы ({reports.length})</h3>
        {reports.length === 0 && <p className="muted">Жалоб нет. Отправьте одну в разделе «Сообщить об угрозе».</p>}
        {reports.map((r) => (
          <div key={r.id} className="adm">
            <p><b>{REPORT_TYPES[r.type]}:</b> {r.value}<small>{r.note}</small></p>
            <span className="lab">{r.status === 'new' ? 'новая' : r.status === 'confirmed' ? 'подтверждена' : 'отклонена'}</span>
            <button className="btn" onClick={() => onStatus(r.id, 'confirmed')}>Подтвердить</button>{' '}
            <button className="btn bad" onClick={() => onStatus(r.id, 'rejected')}>Отклонить</button>
          </div>
        ))}
      </div>
      <div className="box">
        <h3 className="lab">База известных угроз ({known.length})</h3>
        <ul>{known.map((k) => <li key={k.id}>{REPORT_TYPES[k.type]}: <b>{k.value}</b></li>)}</ul>
      </div>
      <form className="box" onSubmit={handleAdd} noValidate>
        <h3 className="lab">Добавить обучающий материал</h3>
        <label htmlFor="at">Заголовок</label>
        <input id="at" value={title} onChange={(e) => setTitle(e.target.value)} />
        <label htmlFor="ax">Текст</label>
        <textarea id="ax" rows="4" value={text} onChange={(e) => setText(e.target.value)} />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" type="submit">Добавить в «Обучение»</button>
      </form>
    </>
  )
}
