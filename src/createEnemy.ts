import { defEasyEnemy, defNormalEnemy, defTankEnemy, type enemy} from "./types/enemy";

export function createEnemy():enemy{
    let enemy:enemy
    const rand=Math.random()
    if(rand<0.2)
        enemy = {...defTankEnemy}
    else if(rand<0.5)
        enemy = {...defNormalEnemy}
    else
        enemy={...defEasyEnemy}
    return enemy
}