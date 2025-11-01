import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserIntro from './UserIntro'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <UserIntro/>
    </>
  )
}

export default App
