import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './bootstrap.min.css'
import Home from './pages/Home'
import Userdashboard from './pages/Userdashboard'
import Admindashboard from './pages/Admindashboard'
import { Route, Routes } from 'react-router-dom'
import Auth from './pages/Auth'
import { ToastContainer } from 'react-toastify'


function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/register' element={<Auth insideRegister={true}/>}/>
        <Route path='/login' element={<Auth/>}/>
        <Route path='/admin-dash' element={<Admindashboard/>}/>
        <Route path='/user-dash' element={<Userdashboard/>}/>
      </Routes>

    <ToastContainer theme='colored' position='top-right'/>

    
    </>
  )
}

export default App
