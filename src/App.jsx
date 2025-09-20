import Main from "./components/Main"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import data from './db/data'
import { useEffect,useState } from "react"


const App = () => {
  


  return (
    <div className='min-h-screen bg-gray-100 overflow-x-hidden'>
      <h1 className=' text-center py-6 text-xl font-bold shadow-lg shadow-blue-900 bg-gradient-to-b from-purple-200 to-blue-500' >Product Cart with Advance filters</h1>
     
      <div className=" flex gap-2">
        <Sidebar  />
        <div >
          <Navbar />
          <Main />
        </div>
      </div>


      
    </div>
  )
}

export default App