import { useEffect, useState } from 'react'
import Hero from './components/Hero.jsx'
import Settings from './components/Settings.jsx'
import Trainer from './components/Trainer.jsx'
import Tips from './components/Tips.jsx'
import Report from './components/Report.jsx'
import LinkChecker from './components/LinkChecker.jsx'
import { COLLECTIONS } from './data.js'

const THEMES = ['lime', 'green']

export default function App() {
  const [scenarios, setScenarios] = useState([])
  const [status, setStatus] = useState('loading') // loading | error | empty | ok
  const [attempt, setAttempt] = useState(0)
  const [theme, setTheme] = useState('lime')
  const [session, setSession] = useState(null)
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')

  useEffect(() => {
    setStatus('loading')
    fetch(`${import.meta.env.BASE_URL}scenarios.json`)
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then((d) => { setScenarios(d); setStatus(d.length ? 'ok' : 'empty') })
      .catch(() => setStatus('error'))
  }, [attempt])

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  function startSession(cfg, scroll = true) {
    const col = COLLECTIONS.find((c) => c.id === cfg.collection)
    const list = scenarios.filter(
      (s) => col.test(s) && (cfg.level === 'all' || String(s.lvl) === cfg.level) && (cfg.channel === 'all' || s.ch === cfg.channel)
    )
    if (!list.length) { setSession(null); setMessage('По этим настройкам заданий нет. Измените фильтры.'); return }
    setMessage('')
    setSession({ list, mode: cfg.mode, index: 0, answers: {} })
    if (scroll) setTimeout(() => document.getElementById('session')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  const answer = (id, value) => setSession((s) => ({ ...s, answers: { ...s.answers, [id]: value } }))
  const go = (index) => setSession((s) => ({ ...s, index }))
  const nextTheme = () => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length])

  return (
    <>
      <header className="nav">
        <div className="wrap navin">
          <a href="#top" className="logo">АНТИФИШИНГ<span>.</span> <small>PRO</small></a>
          <nav>
            <a href="#trainer">Тренажёр</a>
            <a href="#tips">Памятка</a>
            <a href="#results">Результаты</a>
            <button className="icon" onClick={nextTheme} aria-label="Сменить цветовую тему">◐</button>
            <a className="btn" href="#trainer">Начать тест</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <Hero total={scenarios.length} />

        <section id="trainer" className="wrap sec">
          <h2>[ Тренажёр ]</h2>
          <p className="muted">Тренируйтесь с подсказками после ответа или сдайте экзамен без подсказок.</p>
          {status === 'loading' && <p className="state">Загружаем сценарии…</p>}
          {status === 'error' && (
            <div className="state">
              <p>Не удалось загрузить сценарии. Проверьте подключение.</p>
              <button className="btn" onClick={() => setAttempt(attempt + 1)}>Повторить загрузку</button>
            </div>
          )}
          {status === 'empty' && <p className="state">Сценариев пока нет.</p>}
          {status === 'ok' && <Settings scenarios={scenarios} onStart={startSession} message={message} />}
          {session && <Trainer session={session} onAnswer={answer} onGo={go} />}
        </section>

        <section id="tips" className="wrap sec">
          <h2>[ Памятка ]</h2>
          <Tips />
          <LinkChecker />
        </section>

        <section id="results" className="wrap sec">
          <h2>[ Результаты ]</h2>
          <Report session={session} name={name} onName={setName} />
        </section>
      </main>
      <footer className="wrap foot">Учебный проект. Все бренды, адреса и данные вымышлены. Ссылки в сценариях неактивны.</footer>
    </>
  )
}
