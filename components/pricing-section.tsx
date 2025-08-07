import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Star } from "lucide-react"

const plans = [
  {
    name: "Básico",
    price: "Gratis",
    description: "Perfecto para empezar a ganar dinero",
    features: [
      "Hasta 50 tareas por día",
      "Pagos en USDT y COP",
      "Soporte por email",
      "Acceso a Instagram y Facebook",
      "Retiros desde $10 USD",
    ],
    cta: "Empezar gratis",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/mes",
    description: "Para usuarios que quieren maximizar ganancias",
    features: [
      "Tareas ilimitadas",
      "Acceso a todas las redes sociales",
      "Tareas premium con mejor pago",
      "Soporte prioritario 24/7",
      "Retiros instantáneos",
      "Estadísticas avanzadas",
    ],
    cta: "Actualizar a Pro",
    popular: true,
  },
  {
    name: "Empresas",
    price: "Personalizado",
    description: "Para marcas que buscan crecimiento orgánico",
    features: [
      "Campañas personalizadas",
      "Manager dedicado",
      "Reportes detallados",
      "API access",
      "Integración con herramientas",
      "Soporte técnico especializado",
    ],
    cta: "Contactar ventas",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="precios" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Planes para{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">todos</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Desde usuarios que buscan ingresos extra hasta empresas que necesitan crecimiento orgánico
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 ${
                plan.popular ? "ring-2 ring-emerald-500/50 scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-black px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Más popular
                  </div>
                </div>
              )}

              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-gray-400">{plan.period}</span>}
                  </div>
                  <p className="text-gray-400">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black"
                      : "bg-gray-800 hover:bg-gray-700 text-white"
                  }`}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">¿Tienes preguntas sobre nuestros planes?</p>
          <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800 bg-transparent">
            Hablar con soporte
          </Button>
        </div>
      </div>
    </section>
  )
}
