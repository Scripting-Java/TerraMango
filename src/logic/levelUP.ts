import type { monkey } from "../types/monkey";

export function levelUp(monkey:monkey):monkey{
    let tempMonkey:monkey = {...monkey}
    while(tempMonkey.xp>=tempMonkey.nextLvlXp){
        const nextXp = tempMonkey.nextLvlXp
        tempMonkey.xp-=nextXp
        tempMonkey.level+=1
        tempMonkey.atk*=1.05
        tempMonkey.def*=1.05
        tempMonkey.int*=1.05
        tempMonkey.nextLvlXp=Math.ceil(nextXp*1.15)
    }
    return tempMonkey
}