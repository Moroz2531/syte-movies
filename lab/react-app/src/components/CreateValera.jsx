import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"
import RouterLink from "./RouterLink"

const CreateValera = () => {
    return (
        <div>
            <RouterLink
                to={'/api/valera/create'}
                className="grid gap-4 bg-neutral-900 hover:bg-neutral-700/50 border border-neutral-800 p-2 rounded-xl">
                Создать
            </RouterLink>
        </div>
    )
}

export default CreateValera
