import type { enemy } from "./enemy";
import type { monkey } from "./monkey";
import type { tree } from "./tree";

export interface game{
    team:monkey[],
    mangos:number,
    trees:tree[],
    enemies: enemy[]
}