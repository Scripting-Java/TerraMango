import { monkeyDefaults, simpleMonkeyDefault, type monkey, type monkeyType } from "../types/monkey"

export function createMonkey() {
    const type = monkeyProb()
    let monkey: monkey = {...simpleMonkeyDefault}
    for (const temp of monkeyDefaults) {
        if (temp.type === type)
            monkey = { ...temp, mangos: [...temp.mangos] }
    }
    const mult = 1 + 15 * Math.random() / 100
    monkey.atk *= mult
    monkey.def *= mult
    monkey.int *= mult
    return monkey
}

function monkeyProb(): monkeyType {
    const random = Math.random()
    if (random < 0.18)
        return "simple"
    else if (random < 0.26)
        return "genius"
    else if (random < 0.36)
        return "mage"
    else if (random < 0.5)
        return "buff"
    else if (random < 0.57)
        return "super"
    else if (random < 0.77)
        return "lazy"
    else
        return "zombie"
}