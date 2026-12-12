export type enemyTypes = "tank"|"normal"|"easy"

export const enemyTypeArray:enemyTypes[] = ["tank","normal","easy"]

export interface enemy{
    id:number,
    name:string,
    type:enemyTypes,
    hp:number,
    maxHP:number,
    mangoesPerSecond:number
}

export const defTankEnemy:enemy = {
    id: 0,
    name: "Tanky Mango Bandit",
    type: "tank",
    hp: 250,
    maxHP: 250,
    mangoesPerSecond: 40
}

export const defNormalEnemy:enemy = {
    id: 0,
    name: "Mango Bandit",
    type: "normal",
    hp: 150,
    maxHP: 150,
    mangoesPerSecond: 30
}

export const defEasyEnemy:enemy = {
    id: 0,
    name: "Weak Mango Bandit",
    type: "easy",
    hp: 100,
    maxHP: 100,
    mangoesPerSecond: 15
}