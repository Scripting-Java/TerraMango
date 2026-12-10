import { useState } from 'react'

import './App.css'

//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>MangoMonkeys</h1>
      <p>Monkey Business or smth like that</p>
      <p>Big Monkey</p>
    </>
  )
}

export default App