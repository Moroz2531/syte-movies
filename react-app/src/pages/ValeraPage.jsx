import { useContext, useEffect, useState } from "react"
import { api } from "../api/valerasAPI"

const ValeraProgress = (props) => {
    const {
    name,
    value,
    min = 0,
    max = 100,
    type
} = props

const range = max - min
const percentage = range > 0 ? ((value - min) / range) * 100 : 0
const clampedPercentage = Math.max(0, Math.min(percentage, 100))

return (
    type === "text" ? (
        <div className="flex p-2">
            <p className="pr-2">{name}:</p>
            <p>{value}</p>
        </div>
    ) : (
        <div className="flex p-2 items-center">
            <p className="pr-2 whitespace-nowrap">{name}</p> 
            <div className="relative w-full bg-neutral-600 rounded-full h-6 dark:bg-gray-700 overflow-hidden flex items-center justify-center">
                <div 
                    className="absolute left-0 top-0 bg-neutral-300 h-6 rounded-full transition-all duration-300 ease-out" 
                    style={{ width: `${clampedPercentage}%` }}
                ></div>
                <span className="relative z-10 text-xs font-semibold text-white mix-blend-difference">
                    {value}
                </span>
            </div>
        </div>
    )
)
}

const ValeraProgressBar = (props) => {
    const {
        valera
    } = props

    return (
        <div className="w-full">
            <ValeraProgress name="❤️" value={valera.health} min={0} max={100} />
            <ValeraProgress name="🍾" value={valera.mana} min={0} max={100} />
            <ValeraProgress name="😁" value={valera.cheerful} min={-10} max={10} />
            <ValeraProgress name="😩" value={valera.tire} min={0} max={100} />
            <ValeraProgress name="💵" value={valera.money} type="text" />
        </div>
    )
}

const ValeraActionBar = (props) => {
    const { 
        valera,
        params,
        setLoading
     } = props

    const handleAction = ( putData ) => {
        console.log('сработал handleAction')
        putData(params.id)
        setLoading(true)
    }

    const isDisabledWork = valera.tire >= 10 | valera.mana >= 50
    const isDisabledMeditate = valera.tire >= 80 | valera.cheerful > 8
    const isDisabledDrinkAndWatchSerial = valera.cheerful < -5 | valera.mana > 70 | valera.tire > 80 | valera.health < 30 | valera.money < 20
    const isDisabledGoBar = valera.mana > 30 | valera.tire > 75 | valera.health < 35 | valera.money < 100
    const isDisabledDrinkWithMarginals = valera.health < 70 | valera.mana > 30 | valera.tire > 75 | valera.money < 50
    const isDisabledSingInMetro = valera.mana > 80 | valera.tire > 70

    const actions = [
        { name: "Пойти на работу",                   handle: api.workValera,                isDisabled: isDisabledWork},
        { name: "Созерцать природу",                 handle: api.meditateValera,            isDisabled: isDisabledMeditate},
        { name: "Пить вино и смотреть сериал",       handle: api.drinkAndWatchSerialValera, isDisabled: isDisabledDrinkAndWatchSerial},
        { name: "Сходить в бар",                     handle: api.goBarValera,               isDisabled: isDisabledGoBar},
        { name: "Выпить с маргинальными личностями", handle: api.drinkWithMarginalsValera,  isDisabled: isDisabledDrinkWithMarginals},
        { name: "Петь в метро",                      handle: api.singInMetroValera,         isDisabled: isDisabledSingInMetro},
        { name: "Спать",                             handle: api.sleepValera,               isDisabled: false},
    ]

    return (
        <div className="grid pr-4 pl-4 gap-2 grid-cols-2 ml-4 border-l border-neutral-700"> 
            {actions.map((action) => (
                <div key={action.name}>
                    <button
                        disabled={action.isDisabled}
                        className="mt-4 hover:bg-neutral-700/50 border border-dashed border-neutral-700 hover:border-neutral-600 p-2 rounded-xl duration-200 w-full overflow-hidden
                                   disabled:opacity-10"
                        onClick={() => handleAction(action.handle)}
                    >
                        {action.name}
                    </button>
                </div>
            ))}
        </div>
    )
}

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
    }, [loading])

    return (
        <div>
            <div className="border-b border-neutral-700 mb-4">
                <p className="font-medium px-4 py-2">{valera.name}</p>
            </div>
            <div className="grid grid-cols-2">
                <ValeraProgressBar valera={valera} />
                <ValeraActionBar valera={valera} params={params} setLoading={setLoading} />
            </div>
        </div>
    )
}

export default ValeraPage
