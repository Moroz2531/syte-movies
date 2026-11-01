import { api } from "../api/valerasAPI"
import { CreateValeraProvider } from "../context/ValeraContext"
import { useState } from "react"

const CreateValeraForm = () => {
    const [valeraData, setValeraData] = useState({
        name: "Valera",
        health: 100,
        mana: 0,
        cheerful: 0,
        tire: 0,
        money: 0
    })

    const handleCreateValera = (e) => {
        e.preventDefault()
        api.createValera(valeraData)
    }

    const handleStringChange = (e) => {
        const { name, value } = e.target

        setValeraData((prevValera) => ({
            ...prevValera,
            [name]: value
        }))
    }

    const handleNumberChange = (e) => {
        const { name, value } = e.target

        setValeraData((prevValera) => ({
            ...prevValera,
            [name]: Number(value)
        }))
    }

    const CHARACTERISTICS = [
        { name: "health", label: "❤️ здоровье", min: 0, max: 100, accent: "accent-red-500" },
        { name: "mana", label: "🍾 алкоголь в крови", min: 0, max: 100, accent: "accent-yellow-700/80" },
        { name: "cheerful", label: "😁 жизнерадостность", min: -10, max: 10, accent: "accent-yellow-300/80" },
        { name: "tire", label: "😩 усталость", min: 0, max: 100, accent: "accent-blue-900" },
        { name: "money", label: "💵 деньги", min: 0, max: 1000, accent: "accent-blue-900" },
    ];

    return (
        <div>
            <div className="border-b border-neutral-700 mb-4">
                <p className="font-medium px-4 py-2">👤 карточка маргинала</p>
            </div>
            <div className="w-full max-w-xs grid">
                <div className="flex mb-2 gap-2">
                    <p>имя:</p>
                    <input
                        className="overflow-x-auto bg-neutral-800 rounded-md"
                        type="text"
                        name="name"
                        value={valeraData.name}
                        onChange={(e) => handleStringChange(e)}
                    />
                </div>
                <div>
                    {CHARACTERISTICS.map((item) => (
                        <div key={item.name} className="mb-1">
                            <p>{item.label}</p>
                            <input
                                type="range"
                                min={item.min}
                                max={item.max}
                                name={item.name}
                                value={valeraData[item.name] ?? 0}
                                onChange={(e) => handleNumberChange(e)}
                                className={`w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer ${item.accent}`}
                            />
                            <p className="text-xs text-neutral-400 mt-1 text-center">
                                {valeraData[item.name] ?? 0}
                            </p>
                        </div>
                    ))}
                </div>
                <div>
                    <button
                        className="mt-4 hover:bg-neutral-700/50 border border-dashed border-neutral-800 hover:border-neutral-700 p-2 rounded-xl duration-200 w-full"
                        onClick={(e) => handleCreateValera(e)}
                    >
                        создать
                    </button>
                </div>
            </div>
        </div>
    )
}

const CreateValera = () => {
    return (
        <div>
            <CreateValeraForm />
        </div>
    )
}

const CreatePage = () => {
    return (
        <CreateValeraProvider>
            <CreateValera />
        </CreateValeraProvider>
    )
}

export default CreatePage
