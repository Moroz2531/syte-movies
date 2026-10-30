import ValeraList from "./ValeraList.jsx"
import SearchValeras from "./SearchValeras.jsx"
import CreateValera from "./CreateValera.jsx"
import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext.jsx"

const Valeras = () => {
    const {
        loading,
        error
    } = useContext(ValerasContext)

    if (loading === true)
        return (
            <div>
                <p>Загрузка...</p>
            </div>
        )

    return (
        <div>
            <SearchValeras />
            <CreateValera />
            <ValeraList />
        </div>    
    )
}

export default Valeras
