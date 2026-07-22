import React from 'react'
import RoutesRout from './Routes/RoutesRout'
import Navbar from './component/Navbar'
import { AuthProvider } from './context/AuthContext' // 👈 Apna Provider import karo

function App() {
  return (
    <AuthProvider> 
      <div className='min-h-[calc(100vh)] w-full bg-[#0c0e17] text-[#f3f4f6] selection:text-black'>
        <Navbar/>
        <RoutesRout/>
      </div>
    </AuthProvider>
  )
}

export default App