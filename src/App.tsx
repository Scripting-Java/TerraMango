import { useState } from 'react'

import './App.css'
import { dummyMonkeys } from './monkey'

//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>MangoMonkeys</h1>
      <p>A lot of monkeys:</p>

      {dummyMonkeys.map(monkey => (
        <div key={monkey.id}>
          <details>
            <summary>{monkey.name}</summary>
            <p>Attack:{monkey.atk}</p>
            <p>Defense:{monkey.def}</p>
            <p>Intelligence:{monkey.int}</p>
          </details>
        </div>
      ))}
      <p>Monkey Business or smth like that</p>
    </>
  )
}

export default App
