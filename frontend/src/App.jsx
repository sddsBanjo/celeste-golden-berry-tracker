import { useState } from 'react'
import { Header } from './components/Header'
import { ChaptersPage } from './components/chapters/ChaptersPage'
import { PlaythroughDetail } from './components/playthroughs/PlaythroughDetail'
import { PlaythroughsPage } from './components/playthroughs/PlaythroughsPage'

function App() {
  // Navegação simples por estado (sem bibliotecas de rota)
  const [view, setView] = useState('playthroughs')
  const [playthroughId, setPlaythroughId] = useState(null)

  function openPlaythrough(playthrough) {
    setPlaythroughId(playthrough.id)
    setView('detail')
  }

  return (
    <>
      <Header view={view === 'detail' ? 'playthroughs' : view} onNavigate={setView} />
      <main className="container">
        {view === 'playthroughs' && <PlaythroughsPage onOpen={openPlaythrough} />}
        {view === 'detail' && (
          <PlaythroughDetail playthroughId={playthroughId} onBack={() => setView('playthroughs')} />
        )}
        {view === 'chapters' && <ChaptersPage />}
      </main>
    </>
  )
}

export default App
