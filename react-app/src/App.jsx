import Valeras from "./components/Valeras.jsx"
import { ValerasProvider } from "./context/ValerasContext.jsx"

const App = () => {
    return (
        <ValerasProvider>
            <Valeras />
        </ValerasProvider>
    )
}

export default App
