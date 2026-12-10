import './App.css'
import { createMonkey } from './createMonkey'
import type { monkey } from './types/monkey'

//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const monkey:monkey = createMonkey()

  return (
    <>
      <h1>MangoMonkeys</h1>
      <p>Created Monkey:</p>
      <details>
        <summary>{monkey.name}</summary>
        <p>Attack:{monkey.atk}</p>
        <p>Defense:{monkey.def}</p>
        <p>Intelligence:{monkey.int}</p>
      </details>
    </>
  )
}

export default App