import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"
import RouterLink from "./RouterLink"

const CreateValera = () => {
    const {
        createValera,
        newValera,
    } = useContext(ValerasContext)

    return (
        <div>
            <RouterLink
                to={'/api/valera/create'}>
                Создать Валеру
            </RouterLink>
        </div>
    )
}

export default CreateValera
