import { useState } from 'react'
import { Header } from './components/Header'
import { ChaptersPage } from './components/chapters/ChaptersPage'

function App() {
  // Navegação simples por estado (sem bibliotecas de rota)
  const [view, setView] = useState('chapters')

  return (
    <>
      <Header view={view} onNavigate={setView} />
      <main className="container">
        {view === 'chapters' && <ChaptersPage />}
      </main>
    </>
  )
}

export default App
