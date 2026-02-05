import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex justify-center bottom-12 inset-x-0 px-2">
        <div className="flex gap-3 bg-white px-3 py-2 rounded-2xl shadow-xl">

          <button
            onClick={() => setColor("red")}
            className="px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "red" }}
          >Red</button>

          <button
            onClick={() => setColor("green")}
            className="px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "green" }}
          >Green</button>

          <button
            onClick={() => setColor("blue")}
            className="px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "blue" }}
          >Blue</button>

          <button
            onClick={() => setColor("olive")}
            className="px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "olive" }}
          >Olive</button>

          <button
            onClick={() => setColor("olive")}
            className="px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "gray" }}
          >Gray</button>

          <button
            onClick={() => setColor("yellow")}
            className="px-4 py-2 rounded-full text-black"
            style={{ backgroundColor: "yellow" }}
          >yellow</button>
          <button
            onClick={() => setColor("pink")}
            className="px-4 py-2 rounded-full text-black font-medium"
            style={{ backgroundColor: "pink" }}
          >Pink</button>

          <button
            onClick={() => setColor("purple")}
            className="px-4 py-2 rounded-full text-black"
            style={{ backgroundColor: "purple" }}
          >Purple</button>

          <button
            onClick={() => setColor("lavender")}
            className="px-4 py-2 rounded-full text-black"
            style={{ backgroundColor: "lavender" }}
          >Lavender</button>

          <button
            onClick={() => setColor("white")}
            className="px-4 py-3 rounded-full text-black"
            style={{ backgroundColor: "white" }}
          >White</button>
          <button
            onClick={() => setColor("black")}
            className="px-4 py-2 rounded-full text-white"
            style={{ backgroundColor: "black" }}
          >Black</button>

        </div>
      </div>
    </div>
  )
}

export default App
