export type mangoType = "regular"|"modifier"

export interface mango{
    type:mangoType,
    atkBuff?: number,
    defBuff?:number,
    intBuff?:number,  
}