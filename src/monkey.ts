//everything that defines a monkey
export interface monkey{
    id:number,
    name:string,
    atk:number,
    def:number,
    int:number
}

// a bunch of dummy monkeys to play around with
//might make them types later
export const dummyMonkeys: monkey[] = [
    {id:0,name:"Simple Monkey",atk:10,def:10,int:10},
    {id:1,name:"Genius Monkey",atk:12,def:9,int:15},
    {id:2,name:"Weird Monkey",atk:18,def:2,int:4},
    {id:3,name:"Mage Monkey",atk:14,def:12,int:12},
    {id:4,name:"Buff Monkey",atk:16,def:14,int:7},
    {id:5,name:"Super Monkey",atk:14,def:14,int:14},
    {id:6,name:"Lazy Monkey",atk:8,def:15,int:12},
    {id:0,name:"Zombie Monkey",atk:4,def:18,int:2},
]

