import { useState } from "react"
import { api } from "../../api/valerasAPI"

const UserRegister = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [username, setUsername] = useState("")

    const handleCreate = async (e) => {
        e.preventDefault()

        try {
            await api.registerUser({ email, username, password })

            window.history.pushState({}, "", "/api/auth/login")
            window.dispatchEvent(new PopStateEvent("popstate"))
        } catch (error) {
            console.error(error.message)
        }
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="border-b">
                <h2>регистрация</h2>
            </div>

            <input
                type="text"
                placeholder="введите email..."
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            <input
                type="text"
                placeholder="введите username..."
                value={username}
                onChange={e => setUsername(e.target.value)}
            />
            <input
                type="text"
                placeholder="введите password..."
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <button 
            className="mt-4 hover:bg-neutral-700/50 border border-neutral-800 hover:border-neutral-700 p-2 rounded-xl"
            type="submit"
            onClick={handleCreate}
            >
                создать
            </button>
        </div>
    )
}

export default UserRegister
