import type { monkey, monkeyType } from "../types/monkey";
import simple from "../assets/Monkeys/SimpleMonkey.png"
import genius from "../assets/Monkeys/geniusMonkey.png"
import mage from "../assets/Monkeys/MageMonkey.png"
import buff from "../assets/Monkeys/BuffMonkey.png"
import superMonkey from "../assets/Monkeys/SuperMonkey.png"
import lazy from "../assets/Monkeys/Lazy.png"
import zombie from "../assets/Monkeys/ZombieMonkey.png"
import "./monkeyCard.css"

interface monkeyCard {
    monkey: monkey,
    index: number,
    selected: boolean,
    select: () => void,
    spin: () => void,
    canSpin: boolean
}

function getMonkeyImg(type: monkeyType) {
    if (type === "simple")
        return simple
    if(type==="genius")
        return genius
    if(type==="mage")
        return mage
    if(type==="buff")
        return buff
    if(type==="super")
        return superMonkey
    if(type==="lazy")
        return lazy
    if(type==="zombie")
        return zombie
}

function MonkeyCard({ monkey, index, selected, select, spin, canSpin }: monkeyCard) {
    return (
        <div key={index} className={selected ? "card selected" : "card"}>
            <details>
                <summary>
                    <h2>{monkey.name}</h2>
                    <img src={getMonkeyImg(monkey.type)}></img>
                </summary>
                <p>Attack:{monkey.atk.toFixed(2)}</p>
                <p>Defense:{monkey.def.toFixed(2)}</p>
                <p>Intelligence:{monkey.int.toFixed(2)}</p>
            </details>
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
