import { createMonkey } from "./create/createMonkey";
import type { monkey } from "./types/monkey";

export function spin(team:monkey[],selected:number):monkey[]{
    const newTeam = [...team]
    newTeam[selected] = createMonkey()
    return newTeam
}