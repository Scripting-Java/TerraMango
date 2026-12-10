import './App.css'
import { createMonkey } from './createMonkey'
import type { game } from './types/game'
import type { monkey } from './types/monkey'
import { useState } from 'react'
//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const [game,setGame] = useState<game>({team:[createMonkey(),createMonkey(),createMonkey()],mangos:0})
  const monkey:monkey = createMonkey()
  return (
    <>
      <h1>MangoMonkeys</h1>
      <p>Mangos:{game.mangos}</p>
      <p>Team:</p>
      {game.team.map((monkey,ind)=>(
        <details key={ind}>
          <summary>{monkey.name}</summary>
          <p>Attack:{monkey.atk}</p>
          <p>Defense:{monkey.def}</p>
          <p>Intelligence:{monkey.int}</p>
        </details>
      ))}
    </>
  )
}

export default App