import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"

const SearchValeras = (props) => {
    const {
        setSearchValera
     } = props

     const {
        searchValera
     } = useContext(ValerasContext)

     return (
        <div>
            <input
                className="field__input"
                placeholder=" "
                autoComplete="off"
                type="text"
                value={searchValera}
                onInput={e => setSearchValera(e.target.value)}
            />
        </div>
     )
}

export default SearchValeras
