import { useState } from "react"

const useValera = () => {
    const [name, setName] = useState('Valera')
    const [health, setHealth] = useState(100)
    const [mana, setMana] = useState(0)
    const [cheerful, setCheerful] = useState(0)
    const [tire, setTire] = useState(0)
    const [money, setMoney] = useState(0)

    return {
        name,
        setName,
        health,
        setHealth,
        mana,
        setMana,
        cheerful,
        setCheerful,
        tire,
        setTire,
        money,
        setMoney
    }
}

export default useValera
