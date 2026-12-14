import type { monkey } from "../types/monkey";

export interface monkeyBuffs {
    atk: number,
    def: number,
    int: number
}

export function getMonkeyBuffs(monkey: monkey): monkeyBuffs {
    let atk = monkey.atk
    let def = monkey.def
    let int = monkey.int

    for (const mango of monkey.mangos) {
        if (!mango || mango.isMult)
            continue
        if (mango.atk)
                atk += mango.atk
            if (mango.def)
                def +=  mango.def
            if (mango.int)
                int += mango.int
    }
    for (const mango of monkey.mangos) {
        if (mango && mango.isMult) {
            if (mango.atk)
                atk *= (1 + mango.atk)
            if (mango.def)
                def *= (1 + mango.def)
            if (mango.int)
                int *= (1 + mango.int)
        }
    }
    return {atk:atk,def:def,int:int}
}