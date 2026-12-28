
import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-indigo-500/10 text-indigo-400'
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`

  return (
    <nav className="w-full bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <span className="text-white text-xl font-bold tracking-tight">
            Auth<span className="text-indigo-500">Flow</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>

          <NavLink to="/contact" className={linkStyle}>
            Contact
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className="text-sm font-medium text-slate-300 hover:text-white transition"
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-lg shadow-indigo-600/20"
          >
            Get Started
          </NavLink>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
