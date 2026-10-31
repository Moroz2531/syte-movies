import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"

const SearchValeras = () => {
    const {
        setSearchValera,
        searchValera
    } = useContext(ValerasContext)

    return (
        <div>
            <input
                className="bg-gray-300 text-black text-opacity-25"
                placeholder="Поиск..."
                autoComplete="off"
                type="text"
                value={searchValera}
                onInput={e => setSearchValera(e.target.value)}
            />
        </div>
    )
}

export default SearchValeras
