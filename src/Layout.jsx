import React from 'react'
import Header from './components/headder/header'
import Home from './components/home/Home.jsx'
import Footer from './components/footer/footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <> 
    <Header />
    
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout