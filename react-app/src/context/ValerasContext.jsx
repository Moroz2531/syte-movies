import { createContext } from "react";
import useValeras from "../hooks/useValeras";

export const ValerasContext = createContext({})

export const ValerasProvider = (props) => {
    const {
        children
    } = props

    const {
        valeras,
        newValera,
        searchValera,
        filteredValeras,

        setValeras,
        setNewValera,
        setSearchValera,

        createValera,
        openValera
    } = useValeras()

    return (
        <ValerasContext.Provider
            value={{
                valeras,
                newValera,
                searchValera,
                filteredValeras,

                setValeras,
                setNewValera,
                setSearchValera,

                createValera,
                openValera
            }}
        >
            {children}
        </ValerasContext.Provider>
    )
}   
