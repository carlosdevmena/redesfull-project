import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, TrendingUp, Users, BarChart3, Shield } from "lucide-react"

const businessFeatures = [
  {
    icon: TrendingUp,
    title: "Crecimiento Orgánico",
    description: "Aumenta tu audiencia con interacciones reales de usuarios verificados.",
  },
  {
    icon: Users,
    title: "Audiencia Segmentada",
    description: "Llega exactamente a tu público objetivo con filtros demográficos avanzados.",
  },
  {
    icon: BarChart3,
    title: "Analytics Detallados",
    description: "Reportes completos sobre el rendimiento de tus campañas en tiempo real.",
  },
  {
    icon: Shield,
    title: "Interacciones Verificadas",
    description: "Garantizamos que todas las interacciones son de usuarios reales y activos.",
  },
]

export function BusinessSection() {
  return (
    <section id="empresas" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center mb-6">
              <Building2 className="w-8 h-8 text-emerald-500 mr-3" />
              <span className="text-emerald-500 font-semibold">PARA EMPRESAS</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Impulsa tu marca con{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                crecimiento real
              </span>
            </h2>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Miles de marcas confían en RedesFull para hacer crecer su presencia en redes sociales de forma orgánica y
              auténtica. Desde startups hasta Fortune 500, todos encuentran valor en nuestras interacciones verificadas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold"
              >
                Empezar campaña
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 text-white hover:bg-gray-800 bg-transparent"
              >
                Ver caso de estudio
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">500+</div>
                <div className="text-sm text-gray-500">Marcas activas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">95%</div>
                <div className="text-sm text-gray-500">Satisfacción cliente</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {businessFeatures.map((feature, index) => (
              <Card
                key={index}
                className="bg-gray-900/50 border-gray-800 hover:border-emerald-500/50 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
