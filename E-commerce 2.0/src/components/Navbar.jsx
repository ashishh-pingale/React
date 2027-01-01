
import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: 'about' },
    { name: 'Shop', path: 'shop' }
  ]

  return (
    <nav className="w-full bg-slate-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold tracking-tight">
          Sky<span className="text-sky-400">Dart.</span>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-sky-400'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <button className="relative p-2 hover:text-sky-400 transition">
            <span className="text-xl">🛒</span>
            <span className="absolute top-0 right-0 bg-sky-400 text-slate-950 text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>

          <NavLink
            to="/"
            className="hidden sm:block px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold rounded-lg transition"
          >
            Login
          </NavLink>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
