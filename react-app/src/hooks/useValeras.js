import { useState } from "react";
import { useEffect } from "react";
import { api } from "../api/valerasAPI";

const useValeras = () => {
    const [valeras, setValeras] = useState([])

    const [newValera, setNewValera] = useState('')
    const [searchValera, setSearchValera] = useState('')

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        console.log("Сработал useEffect")
        api.getValeras()
        .then(jsonValeras => {
            console.log("Данные успешно получены:", jsonValeras)
            setValeras(jsonValeras)}
        )
        .catch(err => {
            console.log("Ошибка!")
            setError(err)
        })
        .finally(() => {setLoading(false)
            console.log("Завершение загрузки")
        })
        console.log("useEffect отработал")
    }, [])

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
        openValera,

        loading,
        error,
    }
}

export default useValeras
