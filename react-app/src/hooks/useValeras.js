import { useState } from "react";
import { useEffect } from "react";
import useValerasLocalStorage from "./useValerasLocalStorage";

const useValeras = () => {
    const {
        savedValeras,
        saveValeras
    } = useValerasLocalStorage()

    const [valeras, setValeras] = useState(savedValeras)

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
        saveValeras(valeras)
    }, [valeras])

    const clearSearchValeras = searchValera.trim().toLowerCase()
    const filteredValeras = clearSearchValeras.length > 0
        ? valeras.filter(({ id, name }) => (id.toString() + name.toLowerCase()).includes(clearSearchValeras))
        : null

    return {
        valeras,
        newValera,
        searchValera,
        filteredValeras,

        setValeras,
        setNewValera,
        setSearchValera,

        createValera,
        openValera
    }
}

export default useValeras
