import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"
import RouterLink from "./RouterLink"

const CreateValera = () => {
    return (
        <div>
            <RouterLink
                to={'/api/valera/create'}
                className="grid gap-4 bg-neutral-900 hover:bg-neutral-700/50 border border-dashed border-neutral-800 hover:border-neutral-700 p-2 rounded-xl transition-all duration-200 shadow-md group-hover:-translate-y-0.5 w-full min-w-0">
                Создать
            </RouterLink>
        </div>
    )
}

export default CreateValera
