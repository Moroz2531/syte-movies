import { useContext } from "react"
import { ValerasContext } from "../context/ValerasContext"
import RouterLink from "./RouterLink"

const ValeraList = () => {
    const {
        valeras,
        filteredValeras,
    } = useContext(ValerasContext)

    const renderValeras = filteredValeras ?? valeras

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-700 pb-3">
                <h2 className="text-xl font-bold tracking-wide text-neutral-100 flex items-center gap-2">
                    Список Валер
                </h2>
                {renderValeras.length > 0 && (
                    <span className="text-xs bg-neutral-700 text-neutral-300 px-2.5 py-1 rounded-full font-medium">
                        Всего: {renderValeras.length}
                    </span>
                )}
            </div>

            {renderValeras.length === 0 ? (
                <div className="text-center py-12 bg-neutral-900/50 rounded-xl border border-dashed border-neutral-700">
                    <p className="text-neutral-400 font-medium">Сегодня без Валер</p>
                    <p className="text-xs text-neutral-500 mt-1">Попробуйте изменить поисковый запрос или создать нового</p>
                </div>
            ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {renderValeras.map(valera => (
                        <li key={valera.id} className="group">
                            <RouterLink
                                to={`/api/valera/${valera.id}`}
                                className="flex items-center gap-4 bg-neutral-900 hover:bg-neutral-700/50 border border-neutral-800 hover:border-neutral-600 p-4 rounded-xl transition-all duration-200 shadow-md group-hover:-translate-y-0.5"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-neutral-800 text-neutral-400 group-hover:bg-blue-600/10 group-hover:text-blue-400 text-xs font-mono font-bold transition-colors">
                                    #{valera.id}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <span className="block text-sm font-semibold text-neutral-200 group-hover:text-white truncate transition-colors">
                                        {valera.name}
                                    </span>
                                    <span className="block text-xs text-neutral-500">Посмотреть профиль →</span>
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
