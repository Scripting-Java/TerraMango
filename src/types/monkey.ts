import type { modifierMango } from "./modifierMango"

//everything that defines a monkey
export type monkeyType= "simple"|"genius"|"mage"|"buff"|"super"|"lazy"|"zombie"
export const monkeyTypeArray:monkeyType[] = ["simple","genius","mage","buff","super","lazy","zombie"]
export interface monkey{
    id:number,
    name:string,
    type: monkeyType
    atk:number,
    def:number,
    int:number,
    level:number,
    xp:number,
    nextLvlXp:number
    mangos:(modifierMango|null)[]
}

// some default monkeys that i can duplicate and change later
//saves me from creating the entire thing

export const simpleMonkeyDefault: monkey = {
    id: 0,
    name: "Simple Monkey",
    type: "simple",
    atk: 10,
    def: 10,
    int: 10,
    level: 1,
    xp: 0,
    nextLvlXp: 100,
    mangos: [null,null,null]
}

export const geniusMonkeyDefault  : monkey = {
    id: 0,
    name: "Genius Monkey",
    type: "genius",
    atk: 12,
    def: 19,
    int: 15,
    level: 1,
    xp: 0,
    nextLvlXp: 110,
    mangos: [null,null,null]
}

export const mageMonkeyDefault: monkey = {
    id: 0,
    name: "Mage Monkey",
    type: "mage",
    atk: 18,
    def: 12,
    int: 14,
    level: 1,
    xp: 0,
    nextLvlXp: 250,
    mangos: [null,null,null]
}

export const buffMonkeyDefault: monkey = {
    id: 0,
    name: "Buff Monkey",
    type: "buff",
    atk: 16,
    def: 14,
    int: 7,
    level: 1,
    xp: 0,
    nextLvlXp: 150,
    mangos: [null,null,null]
}

export const superMonkeyDefault: monkey = {
    id: 0,
    name: "Super Monkey",
    type: "super",
    atk: 14,
    def: 14,
    int: 14,
    level: 1,
    xp: 0,
    nextLvlXp: 250,
    mangos: [null,null,null]
}

export const lazyMonkeyDefault: monkey = {
    id: 0,
    name: "Lazy Monkey",
    type: "lazy",
    atk: 8,
    def: 15,
    int: 12,
    level: 1,
    xp: 0,
    nextLvlXp: 140,
    mangos: [null,null,null]
}

export const zombieMonkeyDefault: monkey = {
    id: 0,
    name: "Zombie Monkey",
    type: "zombie",
    atk: 4,
    def: 3,
    int: 2,
    level: 1,
    xp: 0,
    nextLvlXp: 50,
    mangos: [null,null,null]
}

export const monkeyDefaults:monkey[] = [simpleMonkeyDefault,geniusMonkeyDefault,mageMonkeyDefault,buffMonkeyDefault,superMonkeyDefault,lazyMonkeyDefault,zombieMonkeyDefault]