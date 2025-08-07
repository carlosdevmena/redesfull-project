"use client"

import { useEffect, useState } from "react"

const stats = [
  {
    value: "1,000",
    label: "USDT MENSUALES POSIBLES",
    prefix: "$",
    color: "text-emerald-400",
  },
  {
    value: "50,000",
    label: "INTERACCIONES COMPLETADAS",
    suffix: "+",
    color: "text-cyan-400",
  },
  {
    value: "2.5",
    label: "SEGUNDOS PROMEDIO POR TAREA",
    color: "text-purple-400",
  },
  {
    value: "0.10",
    label: "USD PROMEDIO POR INTERACCIÓN",
    prefix: "$",
    color: "text-yellow-400",
  },
]

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Únete a una comunidad{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                que genera ingresos reales
              </span>
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed">
              Miles de usuarios ya están monetizando su tiempo en redes sociales. Desde estudiantes hasta profesionales,
              todos encuentran en RedesFull una forma legítima de generar ingresos adicionales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color} transition-all duration-1000 ${isVisible ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}`}
                >
                  {stat.prefix}
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="text-sm text-gray-500 font-medium tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
