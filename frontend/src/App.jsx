import React from 'react'
import { BrowserRouter ,Routes,Route} from 'react-router-dom'
import LandingPage from './components/LandingPage'
import AboutPage from './components/AboutPage'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import RegisterPage from './components/RegisterPage'
import { Toaster } from "react-hot-toast";
import Login from './components/Login'
import DashboardLayout from './components/Dashboard/DashboardLayout'
import { getApps } from '../public/utils/helper'
const App = () => {
  const CurrentApps=getApps();
    
  return (
     <>
    <BrowserRouter>
       <CurrentApps/>
    </BrowserRouter>
    </>
  )
}

export default App