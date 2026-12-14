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
    hp: 150,
    maxHP: 150,
    mangoesPerSecond: 20
}

export const defNormalEnemy:enemy = {
    id: 0,
    name: "Mango Bandit",
    type: "normal",
    hp: 100,
    maxHP: 100,
    mangoesPerSecond: 15
}

export const defEasyEnemy:enemy = {
    id: 0,
    name: "Weak Mango Bandit",
    type: "easy",
    hp: 50,
    maxHP: 50,
    mangoesPerSecond:5
}