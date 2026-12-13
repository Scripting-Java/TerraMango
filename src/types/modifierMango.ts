export type mangoType = "sweet"|"radioactive"|"sour"|"spiky"|"ripe"|"rotten"
export interface modifierMango{
    name:string,
    type:mangoType
    atk?:number,
    def?:number,
    int?:number,
    isMult:boolean
}
//isMult tells you if you multiply (e.g. 10%=>stat*1.1)
//or you add, e.g. +3 Attack

export const modMangoDefaults: modifierMango[] = [
    {
        name: "Sweet Mango",
        type:"sweet",
        atk:3,
        def:3,
        int:-1,
        isMult: false
    },
    {
        name: "Radioactive Mango",
        type:"radioactive",
        atk:0.9,
        def:-0.6,
        int:-0.1,
        isMult: true
    },
    {
        name: "Sour Mango",
        type:"sour",
        atk:-3,
        def:5,
        int:2,
        isMult: false
    },
    {
        name: "Spiky Mango",
        type:"spiky",
        atk:2,
        def:-2,
        isMult: false
    },
    {
        name: "Ripe Mango",
        type:"ripe",
        atk:4,
        def:4,
        int:4,
        isMult: false
    },
    {
        name: "Rotten Mango",
        type:"rotten",
        atk:-5,
        def:-5,
        int:-2,
        isMult: false
    },
]
