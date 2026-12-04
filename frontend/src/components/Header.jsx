import { useEffect, useState } from 'react'
import { getHealth } from '../api'

const VIEWS = [
  { id: 'playthroughs', label: 'Playthroughs' },
  { id: 'chapters', label: 'Capítulos' }
]

export function Header({ view, onNavigate }) {
  const [online, setOnline] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function check() {
      try {
        const data = await getHealth({ signal: controller.signal })
        setOnline(data?.status === 'ok')
      } catch (e) {
        if (e.name !== 'AbortError') setOnline(false)
      }
    }

    check()
    return () => controller.abort()
  }, [])

  return (
    <header className="header">
      <div className="header-inner">
        <h1>
          <img src="/strawberry.svg" alt="" width="28" height="28" />
          Golden Berry Tracker
        </h1>
        <nav className="nav">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              className={view === item.id ? 'active' : ''}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <span className="api-status">
          {online === null ? 'Verificando API…' : online ? '● API online' : '● API offline'}
        </span>
      </div>
    </header>
  )
}
