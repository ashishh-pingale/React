import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <nav className='flex justify-between p-5'>
        <div className='logo'>
          <NavLink to={"/"}>Logo</NavLink>
        </div>
        <div className='flex gap-6'>
            <NavLink to={"/"}>Home</NavLink>
            <NavLink to={"/about"}>About</NavLink>
            <NavLink to={"/contact"}>Contact</NavLink>
        </div>
        <button>Login</button>
      </nav>
  )
}

export default Navbar