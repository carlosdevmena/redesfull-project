"use client"

import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-black/80 backdrop-blur-xl border border-gray-800/50 rounded-2xl md:rounded-full shadow-2xl shadow-black/20">
          <div className="px-6 md:px-8 lg:px-10">
            <div className="flex items-center justify-between h-16 md:h-20">
              {/* Logo */}
              <div className="flex items-center">
                <div className="flex items-center space-x-2 md:space-x-3">
                  <div className="w-8 h-8 md:w-9 md:h-9 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-lg md:rounded-xl flex items-center justify-center">
                    <span className="text-black font-bold text-xs md:text-sm">RF</span>
                  </div>
                  <span className="text-lg md:text-xl font-bold text-white">RedesFull</span>
                </div>
              </div>

              {/* Navigation - Desktop */}
              <nav className="hidden md:flex items-center space-x-8">
                <a
                  href="#como-funciona"
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  Cómo Funciona
                </a>
                <a
                  href="#beneficios"
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  Beneficios
                </a>
                <a
                  href="#precios"
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  Precios
                </a>
                <a
                  href="#empresas"
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  Para Empresas
                </a>
              </nav>

              {/* CTA Button */}
              <div className="hidden md:block">
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold px-6 py-2 rounded-full transition-all duration-200 shadow-lg hover:shadow-emerald-500/25 text-sm"
                >
                  Empezar Gratis
                </Button>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg p-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </Button>
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden border-t border-gray-800/50 mt-2 pt-4 pb-4">
              <div className="flex flex-col space-y-3">
                <a href="#como-funciona" className="text-gray-300 hover:text-white font-medium text-sm py-1">
                  Cómo Funciona
                </a>
                <a href="#beneficios" className="text-gray-300 hover:text-white font-medium text-sm py-1">
                  Beneficios
                </a>
                <a href="#precios" className="text-gray-300 hover:text-white font-medium text-sm py-1">
                  Precios
                </a>
                <a href="#empresas" className="text-gray-300 hover:text-white font-medium text-sm py-1">
                  Para Empresas
                </a>
                <Button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold rounded-full mt-3 text-sm py-2">
                  Empezar Gratis
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
