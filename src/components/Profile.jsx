import NameForm from './NameForm.jsx'
import { DEMO_RATING } from '../data.js'

// props: name, onName, progress (баллы, уровень, значки)
export default function Profile({ name, onName, progress }) {
  const rating = [...DEMO_RATING, [name || 'Вы', progress.points]].sort((a, b) => b[1] - a[1])
  const canCertify = name && progress.answered >= 10 && progress.accuracy >= 70

  return (
    <>
      <div className="box">
        <p className="lab">Уровень: {progress.level}</p>
        <p className="big">{progress.points}<i> б.</i></p>
        <p className="muted">{name || 'Гость'} · ответов: {progress.answered} · точность: {progress.accuracy}%</p>
        <NameForm onSubmit={onName} />
      </div>

      <div className="box">
        <h3 className="lab">Достижения</h3>
        <div className="badges">
          {progress.badges.map((b) => (
            <div key={b.title} className={'badge ' + (b.earned ? 'on' : '')}>
              <b>{b.earned ? '★ ' : '☆ '}{b.title}</b><small>{b.desc}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="box">
        <h3 className="lab">Рейтинг (демо: остальные участники вымышлены)</h3>
        <ol>{rating.map(([n, p]) => <li key={n}>{n}: <b>{p}</b></li>)}</ol>
      </div>

      <div className="box">
        <h3 className="lab">Сертификат</h3>
        {canCertify ? (
          <div className="cert">
            <p className="lab">Антифишинг PRO</p>
            <h3>Сертификат об окончании обучения</h3>
            <p>Выдан: <b>{name}</b></p>
            <p>Уровень: {progress.level} · точность {progress.accuracy}% · {new Date().toLocaleDateString('ru-RU')}</p>
            <button className="btn noprint" onClick={() => window.print()}>Распечатать</button>
          </div>
        ) : (
          <p className="muted">Чтобы получить сертификат: укажите имя, дайте не меньше 10 ответов в тренажёре и наберите точность от 70%.</p>
        )}
      </div>
    </>
  )
}
