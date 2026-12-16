import { useState } from "react"

function App() {
  const [List, SetList] = useState(["главная", "о нас"])

  return (
    <div className="grid grid-cols-1">
        {List.map(list => {
          return (
          <span className="border hover:bg-neutral-800 w-20 hover:text-white">
            {list}
          </span>
        )})}
    </div>
  )
}

export default App
