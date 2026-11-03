import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"

const ValeraListInfo = () => {
    const {
        valeras,
        filteredValeras,
    } = useContext(ValerasContext)

    const renderValeras = filteredValeras ?? valeras

    return (
        <div className="flex gap-x-8">
            <h2 className="text-xl font-bold tracking-wide text-neutral-100 flex items-center gap-2">
                Список Валер
            </h2>
            {renderValeras.length > 0 && (
                <span className="text-xs bg-neutral-700 text-neutral-300 px-2.5 py-1 rounded-full font-medium">
                    Всего: {renderValeras.length}
                </span>
            )}
        </div>
    )
}

export default ValeraListInfo
