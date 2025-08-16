import React, { useState } from 'react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-indigo-200 via-purple-200 to-blue-200 shadow-lg rounded-b-2xl px-4 md:px-8 py-3 flex flex-col md:flex-row justify-between items-center font-sans">
      <div className="flex items-center gap-3">
        <img className="w-12 h-12" src="/logo.jpg" alt="logo" />
        <span className="font-extrabold text-3xl text-indigo-600">Pass<span className="text-teal-500">Flow</span></span>
      </div>
      {/* Hamburger icon for mobile */}
      <button
        className="md:hidden ml-auto"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <img src="/hamburger.svg" alt="menu" className="w-8 h-8" />
      </button>
      {/* Navigation links and GitHub section */}
      <div className={`flex flex-col md:flex-row items-center w-full md:w-auto transition-all duration-300
        ${menuOpen ? 'flex' : 'hidden'} md:flex bg-white md:bg-transparent rounded-xl md:rounded-none shadow md:shadow-none mt-2 md:mt-0 py-2 md:py-0`}>
        <ul className="flex flex-col md:flex-row gap-2 md:gap-8 font-bold text-base md:text-lg text-gray-700 items-center">
          <li>
            <a className="hover:text-indigo-600 px-4 py-2 rounded transition" href="/">Home</a>
          </li>
          <li>
            <a className="hover:text-indigo-600 px-4 py-2 rounded transition" href="/about">About</a>
          </li>
          <li>
            <a className="hover:text-indigo-600 px-4 py-2 rounded transition" href="/contact">Contact</a>
          </li>
        </ul>
        <div className="flex items-center gap-2 md:gap-3 md:ml-8 mt-2 md:mt-0">
          <img src="github.svg" alt="github.com" className="w-7 h-7" />
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <button className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-1 px-4 rounded-xl shadow transition text-sm md:text-base">
              GitHub
            </button>
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar