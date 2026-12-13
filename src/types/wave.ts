import type { enemy } from "./enemy";

export interface wave{
    number:number,
    enemies:enemy[],
    currentEnemy:number
}

