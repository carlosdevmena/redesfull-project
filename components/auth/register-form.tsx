"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Wallet, User, Building } from "lucide-react"
import { useRouter } from "next/navigation"

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [userType, setUserType] = useState<"individual" | "business">("individual")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("Las contraseñas no coinciden")
      return
    }
    if (!formData.acceptTerms) {
      alert("Debes aceptar los términos y condiciones")
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Redirect to dashboard
    router.push("/dashboard")
  }

  const handleWalletConnect = async () => {
    setIsLoading(true)

    // Simulate wallet connection
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Redirect to dashboard
    router.push("/dashboard")
  }

  return (
    <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
      <CardContent className="p-6">
        {/* User Type Selection */}
        <div className="mb-6">
          <Label className="text-white mb-3 block">Tipo de cuenta</Label>
          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant={userType === "individual" ? "default" : "outline"}
              className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                userType === "individual"
                  ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-black"
                  : "border-gray-700 bg-gray-800 text-white hover:bg-gray-700"
              }`}
              onClick={() => setUserType("individual")}
            >
              <User className="w-6 h-6" />
              <span className="text-sm font-medium">Personal</span>
            </Button>
            <Button
              type="button"
              variant={userType === "business" ? "default" : "outline"}
              className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                userType === "business"
                  ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-black"
                  : "border-gray-700 bg-gray-800 text-white hover:bg-gray-700"
              }`}
              onClick={() => setUserType("business")}
            >
              <Building className="w-6 h-6" />
              <span className="text-sm font-medium">Empresa</span>
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white">
              {userType === "business" ? "Nombre de la empresa" : "Nombre completo"}
            </Label>
            <Input
              id="name"
              type="text"
              placeholder={userType === "business" ? "Mi Empresa SAS" : "Juan Pérez"}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-emerald-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-emerald-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">
              Contraseña
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-emerald-500 pr-10"
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 text-gray-400 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-white">
              Confirmar contraseña
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-emerald-500"
              required
            />
          </div>

          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="acceptTerms"
              checked={formData.acceptTerms}
              onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
              className="mt-1 rounded border-gray-700 bg-gray-800"
              required
            />
            <Label htmlFor="acceptTerms" className="text-sm text-gray-400 leading-relaxed">
              Acepto los{" "}
              <Button variant="link" className="text-emerald-400 hover:text-emerald-300 p-0 h-auto text-sm">
                términos y condiciones
              </Button>{" "}
              y la{" "}
              <Button variant="link" className="text-emerald-400 hover:text-emerald-300 p-0 h-auto text-sm">
                política de privacidad
              </Button>
            </Label>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-black font-semibold"
            disabled={isLoading}
          >
            {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full bg-gray-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-gray-900 px-2 text-gray-400">O regístrate con</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full mt-4 border-gray-700 bg-gray-800 text-white hover:bg-gray-700"
            onClick={handleWalletConnect}
            disabled={isLoading}
          >
            <Wallet className="w-4 h-4 mr-2" />
            {isLoading ? "Conectando..." : "Conectar Wallet"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
