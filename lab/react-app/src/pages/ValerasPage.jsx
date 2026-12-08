import Valeras from "../components/Valeras"
import { ValerasProvider } from "../context/ValerasContext"

const ValerasPage = () => {
    return (
        <ValerasProvider>
            <Valeras />
        </ValerasProvider>
    )
}

export default ValerasPage
