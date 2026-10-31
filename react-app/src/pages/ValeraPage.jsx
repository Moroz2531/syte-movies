import { useEffect, useState } from "react"
import { api } from "../api/valerasAPI"

const ValeraPage = (props) => {
    const { params } = props

    const [valera, setValera] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        api.getValeraById(params.id)
            .then(data => setValera(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div>Загрузка...</div>
    if (error) return <div>Ошибка: {error}</div>

    return (
        <div>
            <p>{valera.name}</p>
            <p>{valera.health}</p>
            <p>{valera.mana}</p>
            <p>{valera.cheerful}</p>
            <p>{valera.tire}</p>
            <p>{valera.money}</p>
        </div>
    )
}

export default ValeraPage
