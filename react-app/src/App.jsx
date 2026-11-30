import CreatePage from "./pages/CreatePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import ValeraPage from "./pages/ValeraPage"
import ValerasPage from "./pages/ValerasPage"
import Router from "./Router"

const App = () => {
    const routes = {
        '/api/valera': ValerasPage,
        '/api/valera/create': CreatePage,
        '/api/auth/register': RegisterPage,
        '/api/auth/login': LoginPage,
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
