import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"

const ValeraList = () => {
    const {
        valeras,
        filteredValeras,
        openValera
    } = useContext(ValerasContext)

    const renderValeras = filteredValeras ?? valeras

    return (
        <div className="valeralist">
            <h2 className="valeralist__title">Валеры</h2>
            <ul className="valeralist__list">
                {renderValeras.map(valera => (
                    <li key={valera.id}>
                        <button
                            value={valera.id}
                            onClick={e => openValera(e.target.value)}
                        >{valera.id} {valera.name}</button>
                    </li>
                ))}
            </ul>

            {renderValeras.length === 0 ? (
                <p>Сегодня без Валер</p>
            ) : (
                <p>Количество существующих Валер: {renderValeras.length}</p>
            )}
        </div>
    )
}

export default ValeraList
