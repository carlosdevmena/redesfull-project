"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function EarningsChart() {
  // Simulated data for the last 7 days
  const data = [
    { day: "Lun", earnings: 12.5 },
    { day: "Mar", earnings: 18.2 },
    { day: "Mié", earnings: 15.8 },
    { day: "Jue", earnings: 22.1 },
    { day: "Vie", earnings: 19.7 },
    { day: "Sáb", earnings: 25.3 },
    { day: "Dom", earnings: 14.9 },
  ]

  const maxEarnings = Math.max(...data.map((d) => d.earnings))

  return (
    <Card className="bg-gray-900/50 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          Ganancias de la Semana
          <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
            +$128.50
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-12 text-sm text-gray-400 font-medium">{item.day}</div>
              <div className="flex-1 bg-gray-800 rounded-full h-3 relative overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-500"
                  style={{ width: `${(item.earnings / maxEarnings) * 100}%` }}
                />
              </div>
              <div className="w-16 text-sm text-white font-medium text-right">${item.earnings.toFixed(1)}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Promedio diario</span>
            <span className="text-emerald-400 font-medium">$18.36</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-gray-400">Mejor día</span>
            <span className="text-emerald-400 font-medium">Sábado ($25.30)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
