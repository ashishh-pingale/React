
import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {

  const linkStyle = ({ isActive }) =>
    `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive
        ? 'text-blue-600 bg-blue-50'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`

  return (
    <nav className="w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-8 h-[72px] flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/home" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            AuthFlow
          </span>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          <NavLink to="/home" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>

          <NavLink to="/contact" className={linkStyle}>
            Contact
          </NavLink>
          <NavLink to="/users" className={linkStyle}>
            Users
          </NavLink>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <NavLink
            to="/login"
            className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition"
          >
            Login
          </NavLink>

          <NavLink
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition duration-200 shadow-sm"
          >
            Get Started
          </NavLink>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
