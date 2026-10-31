import { api } from "../api/valerasAPI"
import { CreateValeraProvider } from "../context/ValeraContext"
import { useState } from "react"

const CreateValeraForm = () => {
    const [valeraData, setValeraData] = useState({
        name: "Valera",
        health: 0,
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
            [name]: value || "Valera"
        }))
    }

    const handleNumberChange = (e) => {
        const { name, value } = e.target

        setValeraData((prevValera) => ({
            ...prevValera,
            [name]: Number(value) || 0
        }))
    }

    return (
        <div>
            <form onSubmit={handleCreateValera}>
                <CreateValeraField
                    type="text"
                    text="Имя"
                    name="name"
                    value={valeraData.name}
                    setValue={handleStringChange} />

                <CreateValeraField
                    type="text"
                    text="Здоровье"
                    name="health"
                    value={valeraData.health}
                    setValue={handleNumberChange} />

                <CreateValeraField
                    type="text"
                    text="Алкоголь"
                    name="mana"
                    value={valeraData.mana}
                    setValue={handleNumberChange} />

                <CreateValeraField
                    type="text"
                    text="Жизнерадостность"
                    name="cheerful"
                    value={valeraData.cheerful}
                    setValue={handleNumberChange} />

                <CreateValeraField
                    type="text"
                    text="Усталость"
                    name="tire"
                    value={valeraData.tire}
                    setValue={handleNumberChange} />

                <CreateValeraField
                    type="text"
                    text="Деньги"
                    name="money"
                    value={valeraData.money}
                    setValue={handleNumberChange} />

                <button type="submit">Создать</button>
            </form>
        </div>
    )
}

const CreateValeraField = (props) => {
    const {
        type,
        text,
        name,
        value,
        setValue
    } = props

    return (
        <div>
            <span>{text}</span>
            <input
                type={type}
                placeholder=" "
                name={name}
                value={value}
                onChange={setValue}
            />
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
