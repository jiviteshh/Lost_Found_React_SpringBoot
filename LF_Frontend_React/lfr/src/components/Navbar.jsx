"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
      ? "text-white font-bold underline decoration-2 underline-offset-4"
      : "text-red-100 hover:text-white"
  }

  return (
    <nav className="bg-[var(--color-primary)] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <img src="/logo.png" alt="Logo" className="h-12 w-12 rounded-full object-cover border-2 border-white/20" />
              <span className="text-white text-xl font-bold tracking-wider uppercase">Lost & Found</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className={`px-3 py-2 rounded-md text-sm transition-colors ${isActive("/")}`}>
                Home
              </Link>
              <Link
                to="/lost-items"
                className={`px-3 py-2 rounded-md text-sm transition-colors ${isActive("/lost-items")}`}
              >
                Lost Items
              </Link>
              <Link
                to="/found-items"
                className={`px-3 py-2 rounded-md text-sm transition-colors ${isActive("/found-items")}`}
              >
                Found Items
              </Link>
              <Link
                to="/experience"
                className={`px-3 py-2 rounded-md text-sm transition-colors ${isActive("/experience")}`}
              >
                Reviews
              </Link>
              <Link
                to="/report-lost"
                className="bg-white text-[var(--color-primary)] hover:bg-gray-100 px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-all"
              >
                Report Lost
              </Link>
              <Link
                to="/report-found"
                className="bg-[var(--color-hover)] text-white hover:bg-black/20 px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-all border border-red-900"
              >
                Report Found
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-red-100 hover:text-white hover:bg-[var(--color-hover)] focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[var(--color-primary)] border-t border-red-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-[var(--color-hover)]"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/lost-items"
              className="text-red-100 block px-3 py-2 rounded-md text-base font-medium hover:bg-[var(--color-hover)] hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Lost Items
            </Link>
            <Link
              to="/found-items"
              className="text-red-100 block px-3 py-2 rounded-md text-base font-medium hover:bg-[var(--color-hover)] hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Found Items
            </Link>
            <Link
              to="/experience"
              className="text-red-100 block px-3 py-2 rounded-md text-base font-medium hover:bg-[var(--color-hover)] hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Reviews
            </Link>
            <div className="pt-4 flex flex-col space-y-2 px-3">
              <Link
                to="/report-lost"
                className="bg-white text-[var(--color-primary)] text-center px-4 py-2 rounded-md font-bold"
                onClick={() => setIsOpen(false)}
              >
                Report Lost
              </Link>
              <Link
                to="/report-found"
                className="bg-[var(--color-hover)] text-white text-center px-4 py-2 rounded-md font-bold border border-red-900"
                onClick={() => setIsOpen(false)}
              >
                Report Found
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
