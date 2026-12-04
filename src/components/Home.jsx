import Hero from './Hero.jsx'
import { PAGES } from '../data.js'

// props: total (число сценариев), onGo (перейти в раздел)
export default function Home({ total, onGo }) {
  return (
    <>
      <Hero total={total} onGo={onGo} />
      <section className="wrap sec">
        <h2>[ Платформа ]</h2>
        <div className="mods">
          {PAGES.filter((p) => p[0] !== 'home').map(([id, label, desc], i) => (
            <button key={id} className="mod" onClick={() => onGo(id)}>
              <i>{String(i + 2).padStart(2, '0')}</i><b>{label}</b><small>{desc}</small>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}
