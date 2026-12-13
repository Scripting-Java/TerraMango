import type { monkey } from "../types/monkey";

interface monkeyCard {
    monkey: monkey,
    index: number,
    selected: boolean,
    select: () => void,
    spin: () => void,
    canSpin: boolean
}

function MonkeyCard({ monkey, index, selected, select, spin, canSpin }: monkeyCard) {
    return (
        <div key={index} className={selected ? "card selected" : "card"}>
            <details>
                <summary>{monkey.name}</summary>
                <img src=""></img>
                <p>Attack:{monkey.atk.toFixed(2)}</p>
                <p>Defense:{monkey.def.toFixed(2)}</p>
                <p>Intelligence:{monkey.int.toFixed(2)}</p>
            </details>
            <button onClick={select}>
                {selected ? "Selected" : "Select"}
            </button>
            <button onClick={spin} disabled={!canSpin}>
                Spin
            </button>
        </div>
    )
}

export default MonkeyCard
