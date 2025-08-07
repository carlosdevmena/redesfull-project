import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-28">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-emerald-900/20" />

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 md:mb-8 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Monetiza tus redes sociales.{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Gana dinero real.
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
            La primera plataforma Web3 donde puedes ganar USDT y pesos colombianos por interactuar en redes sociales.
            Likes, seguidores, comentarios - todo tiene valor.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 md:mb-16">
            <Button
              size="lg"
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold px-6 md:px-8 py-3 md:py-4 text-base md:text-lg w-full sm:w-auto"
            >
              Empezar a ganar
              <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-600 text-white hover:bg-gray-800 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg bg-transparent w-full sm:w-auto"
            >
              Ver cómo funciona
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="text-center">
            <p className="text-xs md:text-sm text-gray-500 mb-4 md:mb-6">INTEGRADO CON LAS MEJORES PLATAFORMAS</p>
            <div className="grid grid-cols-2 md:flex md:justify-center md:items-center gap-6 md:space-x-12 opacity-60">
              <div className="flex items-center space-x-2 justify-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">IG</span>
                </div>
                <span className="text-sm md:text-lg font-medium">Instagram</span>
              </div>
              <div className="flex items-center space-x-2 justify-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">TT</span>
                </div>
                <span className="text-sm md:text-lg font-medium">TikTok</span>
              </div>
              <div className="flex items-center space-x-2 justify-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">FB</span>
                </div>
                <span className="text-sm md:text-lg font-medium">Facebook</span>
              </div>
              <div className="flex items-center space-x-2 justify-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">YT</span>
                </div>
                <span className="text-sm md:text-lg font-medium">YouTube</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
