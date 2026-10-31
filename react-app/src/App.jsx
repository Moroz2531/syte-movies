import CreatePage from "./pages/CreatePage"
import ValeraPage from "./pages/ValeraPage"
import ValerasPage from "./pages/ValerasPage"
import Router from "./Router"

const App = () => {
    const routes = {
        '/api/valera': ValerasPage,
        '/api/valera/create': CreatePage,
        '/api/valera/:id': ValeraPage,
        '*': () => <div>404 Page not found</div>
    }

    return (
        <Router routes={routes} />
    )
}

export default App
