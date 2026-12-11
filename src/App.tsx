import './App.css'
import { createMonkey } from './createMonkey'
import { spin } from './spin'
import type { game } from './types/game'
import { useState } from 'react'
//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const [game, setGame] = useState<game>({ team: [createMonkey(), createMonkey(), createMonkey()], mangos: 0 })
  const [selected, setSelected] = useState<number | null>(null)
  
  function handleTeamChange(){
    if(selected!==null){
      setGame({...game,team:spin(game.team,selected)})
      setSelected(null)
    }
  }
  
  return (
    <>
      <h1>MangoMonkeys</h1>
      <p>Mangos:{game.mangos}</p>
      <p>Team:</p>
      <div className='vert'>
        {game.team.map((monkey, ind) => (
          <div key={ind} className={selected===ind ? "card selected":"card"}>
            <details>
              <summary>{monkey.name}</summary>
              <p>Attack:{monkey.atk.toFixed(2)}</p>
              <p>Defense:{monkey.def.toFixed(2)}</p>
              <p>Intelligence:{monkey.int.toFixed(2)}</p>
            </details>
            <button onClick={()=>setSelected(ind)}>
              {selected===ind ? "Selected":"Select"}
            </button>
            <button onClick={handleTeamChange} disabled={selected===null}>
              Spin
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default App