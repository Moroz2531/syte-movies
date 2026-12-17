import { createContext } from "react";
import useValera from "../hooks/useValera";

export const CreateValeraContext = createContext({})

export const CreateValeraProvider = (props) => {
    const {
        children
    } = props

    const {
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
    } = useValera()

    return (
        <CreateValeraContext.Provider
            value={{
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
            }}
        >
            {children}
        </CreateValeraContext.Provider>
    )
}
