import './App.css'
import { createMonkey } from './createMonkey'
import { spin } from './spin'
import type { game } from './types/game'
import { useEffect, useState } from 'react'
//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const [game, setGame] = useState<game>({ team: [createMonkey(), createMonkey(), createMonkey()], mangos: 0, trees:[{mangoProd:1,modMangoChance:0.005,level:1,xp:0,nextXPLevel:100}] })
  const [selected, setSelected] = useState<number | null>(null)
  
  function handleTeamChange(){
    if(selected!==null){
      setGame({...game,team:spin(game.team,selected)})
      setSelected(null)
    }
  }
  function checkTrees(){
    for(const tree in game.trees)
  }

  useEffect(()=>{
    const interval = setInterval(()=>{
      setGame(prev=>{
        let totMangos = 0
        const trees = prev.trees.map(tree => {
          let prod = tree.mangoProd
          totMangos+=prod
          let xp = tree.xp+prod*0.1
          let lvl = tree.level
          let xpNextLvl=tree.nextXPLevel
          if(xp>=xpNextLvl){
            xp-=xpNextLvl
            lvl+=1
            xpNextLvl=Math.ceil(xpNextLvl*1.05)
          }
          return{...tree,mangoProd:prod,level:lvl,xp:xp,nextXPLevel:xpNextLvl}
        })
        return{...prev,mangos:prev.mangos+totMangos,trees}
      })
    },1000)
    return ()=>clearInterval(interval)
  })
   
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