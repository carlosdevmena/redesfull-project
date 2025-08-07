import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, UserPlus, Share2, Play } from "lucide-react"

const tasks = [
  {
    id: 1,
    type: "like",
    platform: "Instagram",
    description: "Dar like a publicación de @marca_ejemplo",
    reward: "$0.15",
    currency: "USDT",
    difficulty: "Fácil",
    timeEstimate: "30s",
    icon: Heart,
    platformColor: "from-pink-500 to-purple-500",
  },
  {
    id: 2,
    type: "follow",
    platform: "TikTok",
    description: "Seguir cuenta @influencer_tech",
    reward: "$0.25",
    currency: "USDT",
    difficulty: "Fácil",
    timeEstimate: "45s",
    icon: UserPlus,
    platformColor: "from-black to-gray-800",
  },
  {
    id: 3,
    type: "comment",
    platform: "Facebook",
    description: "Comentar en publicación sobre tecnología",
    reward: "$0.50",
    currency: "COP",
    difficulty: "Medio",
    timeEstimate: "2min",
    icon: MessageCircle,
    platformColor: "from-blue-600 to-blue-700",
  },
  {
    id: 4,
    type: "share",
    platform: "YouTube",
    description: "Compartir video de producto nuevo",
    reward: "$0.35",
    currency: "USDT",
    difficulty: "Fácil",
    timeEstimate: "1min",
    icon: Share2,
    platformColor: "from-red-600 to-red-700",
  },
]

export function TasksList() {
  return (
    <Card className="bg-gray-900/50 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          Tareas Disponibles
          <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
            {tasks.length} disponibles
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div
                className={`w-10 h-10 bg-gradient-to-r ${task.platformColor} rounded-lg flex items-center justify-center`}
              >
                <task.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-white">{task.platform}</h3>
                  <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                    {task.difficulty}
                  </Badge>
                </div>
                <p className="text-sm text-gray-400 mb-1">{task.description}</p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>⏱️ {task.timeEstimate}</span>
                  <span>
                    💰 {task.reward} {task.currency}
                  </span>
                </div>
              </div>
            </div>
            <Button
              size="sm"
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-medium"
            >
              <Play className="w-4 h-4 mr-1" />
              Empezar
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
