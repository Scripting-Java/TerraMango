import type { monkey } from "../types/monkey";

export function getMonkeyDmg(monkey:monkey):number{
    const rand = Math.random()*(monkey.int-1)/monkey.int
    let dmg = monkey.atk
    if(rand>0.9)
        dmg*=(1+monkey.int/100)
    else if(rand>0.6)
        dmg*=(1+monkey.int/175)
    else if(rand>0.2)
        dmg*=(1-monkey.int/250)
    return dmg
    }