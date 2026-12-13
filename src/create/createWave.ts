import { createEnemy } from "./createEnemy";
import type { enemy } from "../types/enemy";
import type { wave } from "../types/wave";

export function createWave(waveNumber:number):wave{
    const enemies: enemy[] = []
    const enemyCount = 3+waveNumber
    for(let i = 0; i<enemyCount;i++){
        const mult = 1+(waveNumber-1)*0.1
        const enemy = createEnemy(enemies)
        enemy.id = i
        enemy.hp=Math.round(enemy.hp*mult)
        enemy.maxHP=enemy.hp
        enemies.push(enemy)
    }
    const wave:wave  = {number:waveNumber,enemies,currentEnemy:0}
    return wave
}