import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"

const CreateValera = (props) => {
    const {
        createValera
    } = props

    const {
        newValera,
    } = useContext(ValerasContext)

    return (
        <div>
            <button
            value={newValera}
            onClick={createValera}
            >Создать Валеру</button>
        </div>
    )
}

export default CreateValera
