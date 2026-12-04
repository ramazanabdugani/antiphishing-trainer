import { useState } from 'react'
import { REPORT_TYPES } from '../data.js'

// props: onSubmit (передаёт жалобу в App)
export default function ReportThreat({ onSubmit }) {
  const [type, setType] = useState('link')
  const [value, setValue] = useState('')
  const [note, setNote] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function validate() {
    if (type === 'phone' && !/^\+?[\d\s()-]{7,18}$/.test(value.trim())) return 'Введите номер, например +7 700 000 00 00.'
    if (type === 'link' || type === 'site') {
      try { new URL(value.includes('://') ? value.trim() : 'http://' + value.trim()) } catch { return 'Введите корректный адрес сайта.' }
    }
    if (type === 'screen') {
      if (!file) return 'Выберите изображение со скриншотом.'
      if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) return 'Нужно изображение размером до 5 МБ.'
    }
    if (note.trim().length < 10) return 'Опишите ситуацию подробнее (минимум 10 символов).'
    return ''
  }

  function handleSubmit(e) {
    e.preventDefault()
    const msg = validate()
    setError(msg)
    if (msg) return
    onSubmit({ id: Date.now(), type, value: type === 'screen' ? file.name : value.trim(), note: note.trim(), status: 'new' })
    setValue(''); setNote(''); setFile(null); setSent(true)
  }

  return (
    <form className="box" onSubmit={handleSubmit} noValidate>
      <p className="muted">Жалоба попадёт администратору. В учебной версии она хранится только пока открыта страница.</p>
      <label htmlFor="rt">Что отправляем</label>
      <select id="rt" value={type} onChange={(e) => { setType(e.target.value); setSent(false) }}>
        {Object.entries(REPORT_TYPES).map(([id, l]) => <option key={id} value={id}>{l}</option>)}
      </select>
      {type === 'screen' ? (
        <>
          <label htmlFor="rf">Скриншот</label>
          <input id="rf" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} />
        </>
      ) : (
        <>
          <label htmlFor="rv">{type === 'phone' ? 'Номер телефона' : 'Адрес'}</label>
          <input id="rv" value={value} onChange={(e) => setValue(e.target.value)} aria-invalid={!!error} />
        </>
      )}
      <label htmlFor="rn">Что произошло</label>
      <textarea id="rn" rows="4" value={note} onChange={(e) => setNote(e.target.value)} />
      {error && <p className="error" role="alert">{error}</p>}
      {sent && <p className="done" role="status">Спасибо! Жалоба отправлена на проверку.</p>}
      <button className="btn" type="submit">Отправить жалобу</button>
    </form>
  )
}
