import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './app.css'
import EmojiSearch from './Search'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    setCount((count) => count+1)
  }, []);

  return (
    <>
    <EmojiSearch />
     
      <div className="card">
      </div>
    </>
  )
}

export default App
