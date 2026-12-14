import type { monkey, monkeyType } from "../types/monkey";
import simple from "../assets/Monkeys/SimpleMonkey.png"
import genius from "../assets/Monkeys/geniusMonkey.png"
import mage from "../assets/Monkeys/MageMonkey.png"
import buff from "../assets/Monkeys/BuffMonkey.png"
import superMonkey from "../assets/Monkeys/SuperMonkey.png"
import lazy from "../assets/Monkeys/Lazy.png"
import zombie from "../assets/Monkeys/ZombieMonkey.png"
import "./monkeyCard.css"
import { getMonkeyBuffs } from "../logic/monkeyBuffs";

interface monkeyCard {
    monkey: monkey,
    index: number,
    selected: boolean,
    select: () => void,
    spin: () => void,
    canSpin: boolean,
    unequip: (index:number)=>void
}

function getMonkeyImg(type: monkeyType) {
    if (type === "simple")
        return simple
    if (type === "genius")
        return genius
    if (type === "mage")
        return mage
    if (type === "buff")
        return buff
    if (type === "super")
        return superMonkey
    if (type === "lazy")
        return lazy
    if (type === "zombie")
        return zombie
}

function MonkeyCard({ monkey, index, selected, select, spin, canSpin, unequip }: monkeyCard) {
    const buffs = getMonkeyBuffs(monkey)
    return (
        <div key={index} className={selected ? "card selected" : "card"}>
            <details>
                <summary>
                    <h2>{monkey.name}</h2>
                    <img src={getMonkeyImg(monkey.type)}></img>
                </summary>
                <p>Attack:{buffs.atk.toFixed(2)}</p>
                <p>Defense:{buffs.def.toFixed(2)}</p>
                <p>Intelligence:{buffs.int.toFixed(2)}</p>
                <p>Level: {monkey.level}</p>
                <p>{monkey.xp.toFixed(1)}/{monkey.nextLvlXp}</p>
            </details>
            <div className="mangos">
                {monkey.mangos.map((mango, index) => (
                    <div className={`mango ${mango?.type}`} key={index}>
                        {mango ? (
                            <>
                                <h3>{mango.name}</h3>
                                <button className="monkeyButton" onClick={()=>unequip(index)}>Unequip</button>
                                {mango.isMult && mango.atk !== undefined && (
                                    <p>ATK: {(mango.atk + 1) * 100}%</p>
                                )}
                                {mango.isMult && mango.def !== undefined && (
                                    <p>DEF: {(mango.def + 1) * 100}%</p>
                                )}
                                {mango.isMult && mango.int !== undefined && (
                                    <p>INT: {(mango.int + 1) * 100}%</p>
                                )}
                                {!mango.isMult && mango.atk !== undefined && (
                                    <p>ATK: {(mango.atk)}</p>
                                )}
                                {!mango.isMult && mango.def !== undefined && (
                                    <p>DEF: {(mango.def)}</p>
                                )}
                                {!mango.isMult && mango.int !== undefined && (
                                    <p>INT: {(mango.int)}</p>
                                )}
                            </>
                        ):<p>No Mango Equipped!</p>}
                    </div>
                ))}
            </div>
            <div className="buttonHolder">
                <button className="monkeyButton" onClick={select}>
                    {selected ? "Selected" : "Select"}
                </button>
                <button className="monkeyButton" onClick={spin} disabled={!canSpin}>
                    Spin
                </button>
            </div>
        </div>
    )
}

export default MonkeyCard