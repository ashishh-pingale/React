import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

const MainLayout = () => {
  return (
    <div>
    <Navbar />
    <div className='p-4'>
      <Outlet />
    </div>
    
    </div>
  )
}

export default MainLayout