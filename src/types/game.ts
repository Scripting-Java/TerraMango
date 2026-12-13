import type { enemy } from "./enemy";
import type { monkey } from "./monkey";
import type { tree } from "./tree";
import type { wave } from "./wave";

export interface game{
    team:monkey[],
    mangos:number,
    trees:tree[],
    enemies: enemy[],
    wave:wave,
    battling:boolean,
    lost:boolean
}