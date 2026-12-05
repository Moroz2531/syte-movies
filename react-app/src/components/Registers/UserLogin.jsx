import { useState } from "react"
import { api } from "../../api/valerasAPI"

const UserLogin = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            const data = await api.loginUser({ email, password })
            const token = data.token ?? data.Token

            localStorage.setItem("token", token)

            window.history.pushState({}, "", "/api/valera/my")
            window.dispatchEvent(new PopStateEvent("popstate"))
        } catch (error) {
            console.error(error.message)
        }
    }

    const moveReg = (e) => {
        e.preventDefault()
        window.history.pushState({}, "", "/api/auth/register")
        window.dispatchEvent(new PopStateEvent("popstate"))
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="border-b">
                <h2>вход</h2>
            </div>

            <input
                type="email"
                placeholder="введите email..."
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="введите password..."
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <button 
            className="mt-4 hover:bg-neutral-700/50 border border-neutral-800 p-2 rounded-xl"
            type="submit"
            onClick={handleLogin}
            >
                войти
            </button>
            <button
            className="hover:bg-neutral-700/50 border border-neutral-800 p-2 rounded-xl"
            type="button"
            onClick={(e) => moveReg(e)}
            >
                зарегистрироваться
            </button>
        </div>
    )
}

export default UserLogin
