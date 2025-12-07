import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './Components/Dashboard'
import { Routes,Route } from 'react-router-dom'
import AnilFee from './Data/AnilFee'
import Sunilfee from './Data/Sunilfee'
import Mukeshfee from './Data/Mukeshfee'
import Ravifee from './Data/Ravifee'
import Maheshfee from './Data/Maheshfee'
import Home from './Pages/Home'
import Aboutus from './Pages/Aboutus'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/anilfee" element={<AnilFee/>}/>
        <Route path="/Sunilfee" element={<Sunilfee/>}/>
        <Route path="/Mukeshfee" element={<Mukeshfee/>}/>
        <Route path="/Ravifee" element={<Ravifee/>}/>
        <Route path="/Maheshfee" element={<Maheshfee/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<Aboutus/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/SignUp" element={<SignUp/>}/>
      </Routes>


    </>
  )
}

export default App
