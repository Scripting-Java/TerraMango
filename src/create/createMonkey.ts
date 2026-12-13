import { monkeyDefaults, monkeyTypeArray, simpleMonkeyDefault, type monkey, type monkeyType } from "../types/monkey"

export function createMonkey() {
    const randIndex = Math.floor(Math.random() * monkeyTypeArray.length)
    const tempMonkeyType: monkeyType = monkeyTypeArray[randIndex]
    let monkey: monkey = simpleMonkeyDefault
    for (const temp of monkeyDefaults) {
        if (temp.type === tempMonkeyType)
            monkey = {...temp, mangos:[...temp.mangos]}
    }
    const mult = 1+15*Math.random()/100
    monkey.atk*=mult
    monkey.def*=mult
    monkey.int*=mult
    return monkey
}