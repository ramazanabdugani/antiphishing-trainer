import { CHANNELS, DEMO_MONTHS } from '../data.js'

function Bar({ label, value, max, text }) {
  return (
    <div className="hbar">
      <span>{label}</span>
      <div><i style={{ width: (max ? (value / max) * 100 : 0) + '%' }} /></div>
      <b>{text ?? value}</b>
    </div>
  )
}

// props: scenarios, history, linkCount, msgCount, reports, progress
export default function Stats({ scenarios, history, linkCount, msgCount, reports, progress }) {
  const cards = [['Угроз отправлено', reports.length], ['Ссылок проверено', linkCount], ['Сообщений проверено', msgCount], ['Распознано верно', progress.accuracy + '%']]
  const byType = Object.entries(CHANNELS).map(([id, label]) => ({ id, label, n: scenarios.filter((s) => s.ch === id && s.ph).length }))
  const maxType = Math.max(1, ...byType.map((t) => t.n))
  const maxMonth = Math.max(...DEMO_MONTHS.map((m) => m[1]))

  return (
    <>
      <div className="mods">
        {cards.map(([t, v]) => <div key={t} className="box"><p className="big small">{v}</p><small>{t}</small></div>)}
      </div>
      <div className="box">
        <h3 className="lab">Самые частые виды мошенничества в тренажёре</h3>
        {byType.map((t) => <Bar key={t.id} label={t.label} value={t.n} max={maxType} />)}
      </div>
      <div className="box">
        <h3 className="lab">Ваша точность по каналам</h3>
        {byType.map((t) => {
          const mine = history.filter((h) => h.ch === t.id)
          const pct = mine.length ? Math.round((mine.filter((h) => h.correct).length / mine.length) * 100) : 0
          return <Bar key={t.id} label={t.label} value={pct} max={100} text={mine.length ? pct + '%' : '—'} />
        })}
      </div>
      <div className="box">
        <h3 className="lab">Угрозы по месяцам (демо-данные)</h3>
        {DEMO_MONTHS.map(([m, v]) => <Bar key={m} label={m} value={v} max={maxMonth} />)}
      </div>
    </>
  )
}
