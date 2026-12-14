import type { modifierMango } from "../types/modifierMango";
import "./modifierInv.css"
interface modifier {
    mangos: modifierMango[],
    canEquip:boolean,
    equip:(index:number)=>void
}

export default function ModifierMangoInv({ mangos, canEquip,equip }: modifier) {
    return (
        <div className="modifier">
            <h2>Modifier Mangos</h2>
            {mangos.length === 0 && <p>No Modifier Mangos!</p>}
            {mangos.map((mango, index) => (
                <div className={`modifierMango ${mango.type}`} key={index}>
                    <h3>{mango.name} Buff:</h3>
                    {mango.isMult && mango.atk!==undefined && (
                        <p>Attack: {(mango.atk+1)*100}%</p>
                    )}
                    {mango.isMult && mango.def!==undefined && (
                        <p>Defense: {(mango.def+1)*100}%</p>
                    )}
                    {mango.isMult && mango.int!==undefined && (
                        <p>Intelligence: {(mango.int+1)*100}%</p>
                    )}
                    {!mango.isMult && mango.atk!==undefined && (
                        <p>Attack: {(mango.atk)}</p>
                    )}
                    {!mango.isMult && mango.def!==undefined && (
                        <p>Defense: {(mango.def)}</p>
                    )}
                    {!mango.isMult && mango.int!==undefined && (
                        <p>Intelligence: {(mango.int)}</p>
                    )}
                    <button className="equipButton" onClick={()=>equip(index)} disabled={!canEquip}>Equip</button>
                </div>
            ))}
        </div>
    )
}