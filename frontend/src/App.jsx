import { useState } from 'react'
import { Header } from './components/Header'
import { ChaptersPage } from './components/chapters/ChaptersPage'
import { PlaythroughsPage } from './components/playthroughs/PlaythroughsPage'

function App() {
  // Navegação simples por estado (sem bibliotecas de rota)
  const [view, setView] = useState('playthroughs')

  return (
    <>
      <Header view={view} onNavigate={setView} />
      <main className="container">
        {view === 'playthroughs' && <PlaythroughsPage />}
        {view === 'chapters' && <ChaptersPage />}
      </main>
    </>
  )
}

export default App
