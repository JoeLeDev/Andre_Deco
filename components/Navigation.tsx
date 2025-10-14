'use client'

import { useState, useEffect } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false) // Fermer le menu mobile après clic
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <span className={`text-2xl font-bold floral-text ${scrolled ? 'text-rose-red' : 'text-white'}`}>
              🌸 Décoration André
            </span>
          </div>
          
          {/* Navigation desktop */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('accueil')} className={`nav-link ${scrolled ? 'text-navy-blue' : 'text-white'}`}>
              Accueil
            </button>
            <button onClick={() => scrollToSection('services')} className={`nav-link ${scrolled ? 'text-navy-blue' : 'text-white'}`}>
              Services
            </button>
            <button onClick={() => scrollToSection('galerie')} className={`nav-link ${scrolled ? 'text-navy-blue' : 'text-white'}`}>
              Galerie
            </button>
            <button onClick={() => scrollToSection('tarifs')} className={`nav-link ${scrolled ? 'text-navy-blue' : 'text-white'}`}>
              Tarifs
            </button>
            <button onClick={() => scrollToSection('contact')} className={`nav-link ${scrolled ? 'text-navy-blue' : 'text-white'}`}>
              Contact
            </button>
          </div>

          {/* Bouton menu mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className={`p-2 rounded-md transition-colors ${
                scrolled ? 'text-navy-blue hover:bg-gray-100' : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg rounded-lg mt-2 mx-4 overflow-hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('accueil')} 
                className="block w-full text-left px-3 py-2 rounded-md text-navy-blue hover:bg-gray-100 transition-colors"
              >
                🏠 Accueil
              </button>
              <button 
                onClick={() => scrollToSection('services')} 
                className="block w-full text-left px-3 py-2 rounded-md text-navy-blue hover:bg-gray-100 transition-colors"
              >
                💼 Services
              </button>
              <button 
                onClick={() => scrollToSection('galerie')} 
                className="block w-full text-left px-3 py-2 rounded-md text-navy-blue hover:bg-gray-100 transition-colors"
              >
                🖼️ Galerie
              </button>
              <button 
                onClick={() => scrollToSection('tarifs')} 
                className="block w-full text-left px-3 py-2 rounded-md text-navy-blue hover:bg-gray-100 transition-colors"
              >
                💰 Tarifs
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="block w-full text-left px-3 py-2 rounded-md text-navy-blue hover:bg-gray-100 transition-colors"
              >
                📞 Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

