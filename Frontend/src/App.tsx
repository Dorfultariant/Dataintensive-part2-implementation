import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MainPage from './pages/MainPage.tsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <MainPage/>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
