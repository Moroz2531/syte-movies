import ValeraList from "./ValeraList.jsx"
import SearchValeras from "./SearchValeras.jsx"
import CreateValera from "./CreateValera.jsx"
import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext.jsx"

const Valeras = () => {
    return (
        <div>
            <SearchValeras />
            <CreateValera />
            <ValeraList />
        </div>
    )
}

export default Valeras
