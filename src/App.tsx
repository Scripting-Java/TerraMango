import './App.css'
import { getAttackInterval } from './logic/attackInterval'
import { createMonkey } from './create/createMonkey'
import { createWave } from './create/createWave'
import { getMonkeyDmg } from './logic/monkeyDamage'
import { spin } from './spin'
import type { game } from './types/game'
import { useEffect, useState } from 'react'
import MonkeyCard from './components/monkeyCard'
import { createModifierMango } from './create/createModifierMango'
import ModifierMangoInv from './components/modifierInv'
import { levelUp } from './logic/levelUP'
//i know monkeys like bananas
//but i like mangos more
//so im feeding them mangos
function App() {
  const [game, setGame] = useState<game>({
    team: [createMonkey(), createMonkey(), createMonkey()],
    mangos: 100,
    trees: [{ mangoProd: 1, modMangoChance: 0.005, level: 1, xp: 0, nextXPLevel: 100 }],
    enemies: [],
    wave: createWave(1),
    battling: false,
    lost: false,
    modifierMangos: [createModifierMango(), createModifierMango(), createModifierMango()],
  })
  const [selected, setSelected] = useState<number | null>(null)
  const [tick, setTick] = useState(0)
  const treeCost = 25

  function handleTeamChange() {
    if (selected !== null && !game.lost && game.mangos>20) {
      setGame({ ...game, team: spin(game.team, selected), mangos: game.mangos-20 })
      setSelected(null)
    }
  }

  function buyTree() {
    setGame(prev => {
      if (prev.mangos <= treeCost)
        return prev
      return {
        ...prev, mangos: prev.mangos - treeCost,
        trees: [...prev.trees, { mangoProd: 1, modMangoChance: (Math.random() * 0.5 + 0.2) / 100, level: 1, xp: 0, nextXPLevel: 100 }]
      }
    })
  }

  function getProd() {
    const trees = game.trees
    let prod = 0
    for (const tree of trees) {
      prod += tree.mangoProd
    }
    return prod
  }

  function getCumulativeChance() {
    const chances = game.trees.map(tree => tree.modMangoChance)
    const max = Math.max(...chances)
    let cumulativeChance: number
    if (game.trees.length > 10)
      cumulativeChance = max * Math.log(game.trees.length)
    else
      cumulativeChance = max
    return cumulativeChance
  }

  function startFight() {
    if (game.wave.currentEnemy >= game.wave.enemies.length)
      return
    setGame(prev => {
      if (!prev.lost)
        return { ...prev, battling: true }
      else
        return prev
    })
  }

  function teamAttack() {
    setGame(prev => {
      //you can't attack if you're not battling
      if (!prev.battling)
        return prev
      //enemy being attacked rn
      const enemyIndex = prev.wave.currentEnemy
      //if ur out of enemies you win
      if (enemyIndex >= prev.wave.enemies.length)
        return prev
      let totalDmg = 0
      const team = prev.team.map(monkey => {
        const dmg = getMonkeyDmg(monkey)
        totalDmg += dmg
        return levelUp({ ...monkey, xp: monkey.xp + dmg })
      })
      const enemies = [...prev.wave.enemies]
      const target = { ...enemies[enemyIndex] }
      target.hp = Math.max(0, target.hp - totalDmg)
      enemies[enemyIndex] = target
      const defeated = target.hp === 0
      let next = enemyIndex
      if (defeated)
        next = enemyIndex + 1
      //if you run out of enemies the wave finishes
      const complete = next >= enemies.length
      //return properly
      if (complete) {
        const modMangos = [...prev.modifierMangos]
        if (Math.random() < Math.min(1, getCumulativeChance()))
          modMangos.push(createModifierMango())
        const reward = prev.wave.number * 25
        return { ...prev, team: team, wave: createWave(prev.wave.number + 1), battling: false, mangos: prev.mangos + reward, modifierMangos: modMangos }
      }
      return { ...prev, team: team, wave: { ...prev.wave, enemies, currentEnemy: next } }
    })
  }

  function handleAttack() {
    if (tick >= getAttackInterval(game.team)) {
      teamAttack()
      setTick(0)
    }
  }

  //index of slot to unequip
  function handleMangoEquip(index: number) {
    if (selected === null)
      return
    setGame(prev => {
      const team = [...prev.team]
      const monkey = { ...team[selected], mangos: [...team[selected].mangos] }
      //ik this weird but apparently this most efficient way to
      //find first empty slot
      const slot = monkey.mangos.indexOf(null)
      if (slot === -1)
        return prev
      monkey.mangos[slot] = prev.modifierMangos[index]
      team[selected] = monkey
      const modifiers = [...prev.modifierMangos]
      modifiers.splice(index, 1)
      return { ...prev, team, modifierMangos: modifiers }
    })
  }

  function unequipMango(index: number) {
    if (selected === null)
      return
    setGame(prev => {
      const team = [...prev.team]
      const monkey = { ...team[selected], mangos: [...team[selected].mangos] }
      const mango = monkey.mangos[index]
      //can't unequip if you don't have mango
      if (!mango)
        return prev
      //make previous slot empty
      monkey.mangos[index] = null
      //overwrite w/ new copy of monkey
      team[selected] = monkey
      return { ...prev, team: team, modifierMangos: [...prev.modifierMangos, mango] }
    })
  }

  //game tick(every 100 milliseconds)
  useEffect(() => {
    const interval = setInterval(() => { setTick(prev => prev + .1) }, 100)
    return () => clearInterval(interval)
  }, [])

  //tree stuff
  useEffect(() => {
    const interval = setInterval(() => {
      setGame(prev => {
        if (prev.lost)
          return prev
        let totMangos = 0
        const trees = prev.trees.map(tree => {
          let prod = tree.mangoProd
          totMangos += prod
          let xp = tree.xp + prod * 0.1
          let lvl = tree.level
          let xpNextLvl = tree.nextXPLevel
          if (xp >= xpNextLvl) {
            xp -= xpNextLvl
            lvl += 1
            prod *= 1.1
            xpNextLvl = Math.ceil(xpNextLvl * 1.15)
          }
          return { ...tree, mangoProd: prod, level: lvl, xp: xp, nextXPLevel: xpNextLvl }
        })
        return { ...prev, mangos: prev.mangos + totMangos, trees }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  //enemy mango theft
  //one enemey steals mangos every second
  useEffect(() => {
    const interval = setInterval(() => {
      setGame(prev => {
        if (!prev.battling)
          return prev
        //only one enemy at a time steals mangos
        const enemy = prev.wave.enemies[prev.wave.currentEnemy]
        if (!enemy)
          return prev
        const mangos = Math.max(0, prev.mangos - enemy.mangoesPerSecond)
        return { ...prev, mangos, battling: mangos > 0, lost: mangos === 0 }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <h1>MangoMonkeys</h1>
      <div className='addStyle'>
        <p>Mangos: {game.mangos.toFixed(0)}</p>
        <p>Production: {getProd().toFixed(2)} Mangos/Second</p>
        <p>Modifier Mango Chance: {(getCumulativeChance() * 100).toFixed(2)}%</p>
      </div>
      <details>
        <summary className='summaryThing'>Team:</summary>
        <div className='vert'>
          {game.team.map((monkey, ind) => (
            <MonkeyCard key={monkey.id} monkey={monkey} index={ind} selected={selected === ind} select={() => setSelected(ind)} spin={handleTeamChange} canSpin={selected !== null} unequip={unequipMango}></MonkeyCard>
          ))}
        </div>
      </details>
      <details>
        <summary className='summaryThing'>Orchard</summary>
        <button onClick={buyTree} disabled={game.mangos < treeCost}>
          Buy A Tree For {treeCost} Mangos
        </button>
        <div className='vert'>
          {game.trees.map((tree, ind) => (
            <div className='card' key={ind}>
              <h3>Mango Tree {ind + 1}</h3>
              <p>Level: {tree.level}</p>
              <p>Production: {tree.mangoProd.toFixed(2)}</p>
              <p>Modifier Chance: {(tree.modMangoChance * 100).toFixed(2)}%</p>
              <p>XP: {tree.xp.toFixed(2)}/{tree.nextXPLevel}</p>
            </div>
          ))}
        </div>
      </details>
      <details>
        <summary className='summaryThing'>Modifier Inventory</summary>
        <ModifierMangoInv mangos={game.modifierMangos} canEquip={selected !== null && game.team[selected].mangos.includes(null)} equip={handleMangoEquip}></ModifierMangoInv>
      </details>
      <div className='wave'>
        <h2 className='addStyle'>Current Wave: {game.wave.number}</h2>
        {game.battling && (
          <div className='addStyle'>
            <h3>{game.wave.enemies[game.wave.currentEnemy].name}</h3>
            <p>HP:{game.wave.enemies[game.wave.currentEnemy].hp.toFixed(2)}/{game.wave.enemies[game.wave.currentEnemy].maxHP}</p>
          </div>
        )}
      </div>
      {!game.lost &&
        <button onClick={startFight} disabled={game.battling}>
          {game.battling ? "Battling" : "Fight"}
        </button>}
      {game.battling && (
        <button onClick={handleAttack} className={tick < getAttackInterval(game.team) ? "cant" : "can"} disabled={tick < getAttackInterval(game.team)}>Attack</button>
      )}
      {game.lost && (
        <div className='lost'>
          <h1>You Have Lost!</h1>
          <p>Refresh The Page To Play Again</p>
        </div>
      )}
    </>
  )
}

export default App