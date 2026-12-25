import logoDark from './assets/logo-dark-mode.svg'
import logoLight from './assets/logo-light-mode.svg'
import { Header } from './components/Header'

function App() {
  return (
    <>
      <Header
        logo={
          <picture className="block h-full w-full">
            <source srcSet={logoDark} media="(prefers-color-scheme: dark)" />
            <img
              src={logoLight}
              alt=""
              className="h-full w-full object-contain"
            />
          </picture>
        }
      />
      <main id="main-content" tabIndex={-1} className="flex-1" />
    </>
  )
}

export default App
