import ValeraList from "./ValeraList.jsx"
import SearchValeras from "./SearchValeras.jsx"
import CreateValera from "./CreateValera.jsx"

const Valeras = () => {
    return (
        <div className="text-center">
            <SearchValeras />
            <CreateValera />
            <ValeraList />
        </div>
    )
}

export default Valeras
