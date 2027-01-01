import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'
import { removeUser } from '../../features/AuthSlice'

const MainProtected = () => {

    let {user} = useSelector((store) => store.auth)

    if(!user) {
        return <Navigate to={'/'}/>
    }
  return <Outlet />
    
  
}

export default MainProtected