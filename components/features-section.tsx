import { Card, CardContent } from "@/components/ui/card"
import { Coins, Shield, Zap, Users, TrendingUp, Globe } from "lucide-react"

const features = [
  {
    icon: Coins,
    title: "Pagos Instantáneos",
    description: "Recibe USDT y pesos colombianos al instante por cada interacción completada.",
    gradient: "from-emerald-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Verificación Automática",
    description: "Sistema inteligente que verifica automáticamente todas las interacciones realizadas.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Rápido y Eficiente",
    description: "Completa tareas en segundos y ve tu saldo crecer en tiempo real.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Para Todos",
    description: "Personas, influencers y marcas pueden beneficiarse de nuestra plataforma.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: TrendingUp,
    title: "Crecimiento Real",
    description: "Interacciones genuinas que realmente impulsan el crecimiento de tu audiencia.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Globe,
    title: "Global y Multilingüe",
    description: "Disponible en múltiples idiomas con soporte para usuarios de todo el mundo.",
    gradient: "from-cyan-500 to-blue-500",
  },
]

export function FeaturesSection() {
  return (
    <section id="beneficios" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Diseñado para el{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              mundo real
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            RedesFull combina lo mejor del marketing digital, la economía de creadores y la tecnología blockchain para
            crear oportunidades reales de ingresos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
