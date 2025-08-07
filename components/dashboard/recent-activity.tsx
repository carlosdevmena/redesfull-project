import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, XCircle } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "completed",
    action: "Like en Instagram",
    platform: "@marca_tech",
    reward: "$0.15",
    time: "Hace 5 min",
    status: "completed",
  },
  {
    id: 2,
    type: "completed",
    action: "Seguir en TikTok",
    platform: "@creator_music",
    reward: "$0.25",
    time: "Hace 12 min",
    status: "completed",
  },
  {
    id: 3,
    type: "pending",
    action: "Comentario en Facebook",
    platform: "@empresa_local",
    reward: "$0.50",
    time: "Hace 18 min",
    status: "pending",
  },
  {
    id: 4,
    type: "completed",
    action: "Share en YouTube",
    platform: "@canal_educativo",
    reward: "$0.35",
    time: "Hace 25 min",
    status: "completed",
  },
  {
    id: 5,
    type: "failed",
    action: "Like en Instagram",
    platform: "@perfil_privado",
    reward: "$0.15",
    time: "Hace 32 min",
    status: "failed",
  },
]

const statusConfig = {
  completed: {
    icon: CheckCircle,
    color: "text-emerald-400",
    bg: "bg-emerald-500/20",
    border: "border-emerald-500/30",
    label: "Completado",
  },
  pending: {
    icon: Clock,
    color: "text-yellow-400",
    bg: "bg-yellow-500/20",
    border: "border-yellow-500/30",
    label: "Pendiente",
  },
  failed: {
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-500/20",
    border: "border-red-500/30",
    label: "Fallido",
  },
}

export function RecentActivity() {
  return (
    <Card className="bg-gray-900/50 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const config = statusConfig[activity.status as keyof typeof statusConfig]
          const StatusIcon = config.icon

          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div className={`w-8 h-8 rounded-full ${config.bg} flex items-center justify-center mt-0.5`}>
                <StatusIcon className={`w-4 h-4 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-white truncate">{activity.action}</p>
                  <Badge variant="outline" className={`text-xs ${config.color} ${config.bg} ${config.border} ml-2`}>
                    {config.label}
                  </Badge>
                </div>
                <p className="text-xs text-gray-400 mb-1">{activity.platform}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{activity.time}</span>
                  <span
                    className={`text-xs font-medium ${activity.status === "completed" ? "text-emerald-400" : "text-gray-400"}`}
                  >
                    {activity.reward}
                  </span>
                </div>
              </div>
            </div>
          )
        })}

        <div className="text-center pt-4">
          <button className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
            Ver toda la actividad →
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
