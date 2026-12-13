import { modMangoDefaults, type mangoType, type modifierMango } from "../types/modifierMango"

function mangoProb(): mangoType {
    const random = Math.random()
    if (random < 0.1)
        return "radioactive"
    else if (random < 0.25)
        return "sweet"
    else if (random < 0.35)
        return "ripe"
    else if (random < 0.5)
        return "spiky"
    else if (random < 0.65)
        return "sour"
    else
        return "rotten"
}

export function createModifierMango(): modifierMango {
    const type = mangoProb()
    const mango = modMangoDefaults.find(mango => mango.type === type)!
    return { ...mango }
}