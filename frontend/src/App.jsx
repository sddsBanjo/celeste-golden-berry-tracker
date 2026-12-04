import { Header } from './components/Header'
import { ChaptersPage } from './components/chapters/ChaptersPage'

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <ChaptersPage />
      </main>
    </>
  )
}

export default App
