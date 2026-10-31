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
        <div className="min-h-screen bg-neutral-900 text-white p-6 md:p-12">
            <Router routes={routes} />
        </div>
    )
}

export default App
