import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, DollarSign, Target, Clock } from "lucide-react"

const stats = [
  {
    title: "Ganancias Totales",
    value: "$127.50",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: DollarSign,
    description: "USDT + COP este mes",
  },
  {
    title: "Tareas Completadas",
    value: "234",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: Target,
    description: "En los últimos 7 días",
  },
  {
    title: "Tasa de Éxito",
    value: "96.8%",
    change: "+2.1%",
    changeType: "positive" as const,
    icon: TrendingUp,
    description: "Tareas verificadas",
  },
  {
    title: "Tiempo Promedio",
    value: "2.3min",
    change: "-0.5min",
    changeType: "positive" as const,
    icon: Clock,
    description: "Por tarea completada",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span
                className={`text-sm font-medium ${
                  stat.changeType === "positive" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {stat.change}
              </span>
              <span className="text-xs text-gray-500 ml-2">vs mes anterior</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
