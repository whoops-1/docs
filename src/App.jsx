import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Background from './components/Background.jsx'
import Foreground from './components/Foreground.jsx'

function App() {
  
  return (
    <div className="w-full h-screen relative bg-zinc-800">
      <Background />
      <Foreground />

    </div>
  )
}

export default App
