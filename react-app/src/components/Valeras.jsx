import { useState, useEffect } from "react"
import ValeraList from "./ValeraList.jsx"
import SearchValeras from "./SearchValeras.jsx"
import { ValerasContext } from "../context/ValerasContext.js"
import CreateValera from "./CreateValera.jsx"

const Valeras = () => {
    const [valeras, setValeras] = useState(() => {
        const savedValeras = localStorage.getItem('valeras')

        if (savedValeras) {
            return JSON.parse(savedValeras)
        }
        return []
    })

    const [newValera, setNewValera] = useState('')
    const [searchValera, setSearchValera] = useState('')

    const createValera = () => {
        const valera = {
            id: Date.now().toString(),
            name: 'Валера'
        }
        setValeras([...valeras, valera])
        setNewValera('')
        setSearchValera('')
    }

    const openValera = (valeraId) => {
        console.log(`открыть Валеру с идентификатором: ${valeraId}`)
    }

    useEffect(() => {
        localStorage.setItem('valeras', JSON.stringify(valeras))
    }, [valeras])

    const clearSearchValeras = searchValera.trim().toLowerCase()
    const filteredValeras = clearSearchValeras.length > 0
        ? valeras.filter(({ id, name }) => (id.toString() + name.toLowerCase()).includes(clearSearchValeras))
        : null

    return (
        <ValerasContext.Provider
            value={{
                valeras,
                newValera,
                searchValera,
                filteredValeras
            }}
        >
            <div>
            <SearchValeras 
                setSearchValera={setSearchValera} 
            />

            <ValeraList 
                onHandleClick={openValera}
            />

            <CreateValera
                createValera={createValera}
            />
            </div>
        </ValerasContext.Provider>        
    )
}

export default Valeras
