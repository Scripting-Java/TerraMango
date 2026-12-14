import type { monkey } from "../types/monkey";
import { getMonkeyBuffs } from "./monkeyBuffs";

export function getMonkeyDmg(monkey:monkey):number{
    const buffs = getMonkeyBuffs(monkey)
    const rand = Math.random()*(monkey.int-1)/monkey.int
    let dmg = buffs.atk
    if(rand>0.9)
        dmg*=(1+buffs.int/100)
    else if(rand>0.6)
        dmg*=(1+buffs.int/175)
    else if(rand>0.2)
        dmg*=(1-buffs.int/250)
    return dmg
    }