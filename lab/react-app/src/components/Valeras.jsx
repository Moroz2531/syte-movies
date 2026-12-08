import ValeraList from "./ValeraList.jsx"
import SearchValeras from "./SearchValeras.jsx"
import CreateValera from "./CreateValera.jsx"
import ValeraListInfo from "./ValeraListInfo.jsx"

const Valeras = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-700 pb-3">
                <ValeraListInfo />
                <SearchValeras />
            </div>
            <div className="flex justify-between">
                <div className="grow-2">
                    <ValeraList />
                </div>
                <div className="flex flex-col text-left gap-3 p-4 w-44 ml-16 mr-16 border-neutral-700/35 border-l">
                    <CreateValera />
                </div>
            </div>
        </div>
    )
}

export default Valeras
