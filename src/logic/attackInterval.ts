import type { monkey } from "../types/monkey";
import { getMonkeyBuffs } from "./monkeyBuffs";

export function getAttackInterval(team:monkey[]):number{
    let totalDef = 0
    for(const monkey of team){
        const monkeyDef = getMonkeyBuffs(monkey).def
        totalDef+=monkeyDef
    }
    const normalPause = 3.5
    const normalDef = 54
    return normalPause/(1+totalDef/normalDef)
    //here's a quick breakdown on how the math works
    //normalPause is the normal duration per attack, which means that without this the player would be able to click/attack every 3.5 seconds which is fair since this isn't a clicking game.
    //normalDef is thwe normal amount of defense(3 monkeys, 18 ish each)

    //This equation just means it's very hard to click fast because to attack every second, you need 135 defense, and to attack every 2 seconds, you need 40.5 defense
    //that's like lv 10 monkeys so it's kind of fair because you'll likely only need it at the harder tiers
}