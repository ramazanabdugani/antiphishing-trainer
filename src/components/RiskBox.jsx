const TITLES = { low: 'Явных признаков нет', mid: 'Есть подозрения', high: 'Высокий риск' }

// props: level (low | mid | high), found (список признаков)
export default function RiskBox({ level, found }) {
  return (
    <div className={'result risk ' + level} role="status">
      <h3>{TITLES[level]}</h3>
      {found.length ? <ul>{found.map((f) => <li key={f.text}>{f.text}</li>)}</ul> : <p>Подозрительных признаков не найдено.</p>}
      <p className="muted">Это не гарантия безопасности. Если сомневаетесь, проверьте отправителя или адрес другим способом.</p>
    </div>
  )
}
