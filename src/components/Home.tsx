import { useState } from "react"

const Home = () => {
   const [number,setNumber] = useState('0')
   const [value,setValue] = useState('')

  return (
    <div>
      <div className="w-72 mx-auto mt-20 bg-gray-100 rounded-lg shadow-lg p-4">
  <input 
    type="text" 
    className="w-full bg-white text-right text-2xl p-3 rounded-md mb-4 focus:outline-none" 
    disabled 
    value = {value}
  />

  <div className="grid grid-cols-4 gap-2">

    <button onClick={()=>setValue(prev=>prev+7)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">7</button>
    <button onClick={()=>setValue(prev=>prev+8)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">8</button>
    <button onClick={()=>setValue(prev=>prev+9)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">9</button>
    <button  className="bg-orange-400 hover:bg-orange-500 text-white text-xl font-bold py-4 rounded">/</button>

    <button onClick={()=>setValue(prev=>prev+4)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">4</button>
    <button onClick={()=>setValue(prev=>prev+5)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">5</button>
    <button onClick={()=>setValue(prev=>prev+6)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">6</button>
    <button className="bg-orange-400 hover:bg-orange-500 text-white text-xl font-bold py-4 rounded">*</button>

    <button onClick={()=>setValue(prev=>prev+1)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">1</button>
    <button onClick={()=>setValue(prev=>prev+2)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">2</button>
    <button onClick={()=>setValue(prev=>prev+3)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">3</button>
    <button  className="bg-orange-400 hover:bg-orange-500 text-white text-xl font-bold py-4 rounded">-</button>

    <button onClick={()=>setValue(prev=>prev+0)} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">0</button>
    <button onClick={()=>setValue(prev=>prev+'.')} className="bg-gray-200 hover:bg-gray-300 text-xl font-bold py-4 rounded">.</button>
    <button  className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 rounded">=</button>
    <button  className="bg-orange-400 hover:bg-orange-500 text-white text-xl font-bold py-4 rounded">+</button>
  </div>
</div>


      
    </div>
  )
}

export default Home
