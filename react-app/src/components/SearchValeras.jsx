import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"

const SearchValeras = () => {
    const {
        setSearchValera,
        searchValera
    } = useContext(ValerasContext)

    return (
        <div className="w-1/3 max-w-md min-w-44">
            <input
                className="w-full bg-gray-200 text-black placeholder-gray-500/80 rounded-lg px-4 py-1"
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
