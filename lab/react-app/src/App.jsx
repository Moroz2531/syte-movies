import { useEffect, useState } from "react"
import CreatePage from "./pages/CreatePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import ValeraPage from "./pages/ValeraPage"
import ValerasPage from "./pages/ValerasPage"
import Router, { useRoute } from "./Router"

const PUBLIC_ROUTES = ['/api/auth/register', '/api/auth/login']

const App = () => {
    const path = useRoute()
    const [token, setToken] = useState(() => localStorage.getItem("token"))

    useEffect(() => {
        const syncToken = () => setToken(localStorage.getItem("token"))

        window.addEventListener('popstate', syncToken)
        window.addEventListener('storage', syncToken)

        return () => {
            window.removeEventListener('popstate', syncToken)
            window.removeEventListener('storage', syncToken)
        }
    }, [])

    const routes = {
        '/api/valera': ValerasPage,
        '/api/valera/my': ValerasPage,
        '/api/valera/create': CreatePage,
        '/api/auth/register': RegisterPage,
        '/api/auth/login': LoginPage,
        '/api/valera/my/:id': ValeraPage,
        '/api/valera/:id': ValeraPage,
        '*': () => <div>404 Page not found</div>
    }

    if (!token && !PUBLIC_ROUTES.includes(path)) {
        return (
            <div className="min-h-screen bg-neutral-900 text-white p-6 md:p-12">
                <LoginPage />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-neutral-900 text-white p-6 md:p-12">
            <Router routes={routes} />
        </div>
    )
}

export default App
