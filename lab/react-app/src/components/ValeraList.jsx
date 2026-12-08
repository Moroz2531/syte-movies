import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"
import RouterLink from "./RouterLink"

const ValeraList = () => {
    const {
        valeras,
        filteredValeras,
    } = useContext(ValerasContext)

    const renderValeras = filteredValeras ?? valeras
    const baseRoute = window.location.pathname.startsWith("/api/valera/my")
        ? "/api/valera/my"
        : "/api/valera"

    return (
        <div className="space-y-6">
            {renderValeras.length === 0 ? (
                <div className="text-center py-12 rounded-xl border border-dashed border-neutral-700">
                    <p className="text-neutral-400">Сегодня без Валер</p>
                    <p className="text-xs text-neutral-500 mt-1">Измените поисковый запрос</p>
                </div>
            ) : (
                <ul className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
                    {renderValeras.map(valera => (
                        <li key={valera.id} className="group list-none min-w-[210px] max-w-lg">
                            <RouterLink
                                to={`${baseRoute}/${valera.id}`}
                                className="flex gap-4 hover:bg-neutral-700/50 border border-neutral-800 p-4 rounded-xl"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-neutral-800 text-neutral-400 text-xs">
                                    #{valera.id}
                                </div>

                                <div className="flex-1 min-w-0 overflow-hidden">
                                    <span className="block text-sm text-neutral-200">
                                        {valera.name}
                                    </span>
                                    <span className="block text-xs text-neutral-500">
                                        Посмотреть профиль →
                                    </span>
                                </div>
                            </RouterLink>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default ValeraList
