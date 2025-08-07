import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, UserPlus, Link, CheckCircle, DollarSign } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Regístrate",
    description: "Crea tu cuenta gratuita y conecta tu wallet para recibir pagos instantáneos.",
    step: "01",
  },
  {
    icon: Link,
    title: "Elige tareas",
    description: "Selecciona las interacciones que quieres realizar: likes, seguidores, comentarios.",
    step: "02",
  },
  {
    icon: CheckCircle,
    title: "Completa acciones",
    description: "Realiza las interacciones en las redes sociales. Nuestro sistema verifica automáticamente.",
    step: "03",
  },
  {
    icon: DollarSign,
    title: "Recibe pagos",
    description: "Gana USDT o pesos colombianos al instante. Retira cuando quieras, sin mínimos.",
    step: "04",
  },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Cómo funciona{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              RedesFull
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            En solo 4 pasos simples puedes empezar a monetizar tu tiempo en redes sociales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="bg-gray-900/50 border-gray-800 hover:border-emerald-500/50 transition-all duration-300 h-full">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl font-bold text-gray-800 mb-4">{step.step}</div>
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-white">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-emerald-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
