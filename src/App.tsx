import { Header } from './components/Header'

function App() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1" />
    </>
  )
}

export default App
