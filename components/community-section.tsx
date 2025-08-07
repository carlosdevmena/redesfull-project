"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CommunitySection() {
  return (
    <section className="py-24 bg-gradient-to-r from-emerald-900/20 via-black to-cyan-900/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8">
          ¿Listo para empezar a{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            generar ingresos?
          </span>
        </h2>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Únete a miles de usuarios que ya están monetizando su tiempo en redes sociales. Sin inversión inicial, sin
          riesgos, solo oportunidades reales.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button
            size="lg"
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold px-8 py-4 text-lg"
          >
            Crear cuenta gratis
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-gray-600 text-white hover:bg-gray-800 px-8 py-4 text-lg bg-transparent"
          >
            Ver demo en vivo
          </Button>
        </div>

        {/* Botón para compartir */}
        <div className="mb-16">
          <Button
            variant="ghost"
            className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "RedesFull - Monetiza tus redes sociales",
                  text: "Descubre cómo ganar USDT y pesos colombianos por interacciones en redes sociales",
                  url: window.location.href,
                })
              } else {
                navigator.clipboard.writeText(window.location.href)
                alert("¡Link copiado al portapapeles!")
              }
            }}
          >
            📤 Compartir RedesFull
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-emerald-400 mb-2">24/7</div>
            <div className="text-sm text-gray-500">Soporte disponible</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-cyan-400 mb-2">0%</div>
            <div className="text-sm text-gray-500">Comisión de registro</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400 mb-2">Instant</div>
            <div className="text-sm text-gray-500">Pagos inmediatos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-400 mb-2">Global</div>
            <div className="text-sm text-gray-500">Disponible mundialmente</div>
          </div>
        </div>
      </div>
    </section>
  )
}
