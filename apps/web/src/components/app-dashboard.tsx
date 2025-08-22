"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { UserRegistrationForm } from "@/components/user-registration-form"
import { UserList } from "@/components/user-list"
import { User } from "@/types/user"
import { Plus, Users, UserCheck, Activity } from "lucide-react"

export function AppDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [backendStatus, setBackendStatus] = useState<string>("")
  const [showForm, setShowForm] = useState(false)

  const fetchBackendStatus = async () => {
    try {
      const res = await fetch("http://localhost:3001/api")
      const data = await res.json()
      setBackendStatus(data.message || "Backend connecté!")
    } catch (err) {
      setBackendStatus("Backend non connecté")
    }
  }

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/users")
      if (res.ok) {
        const data = await res.json()
        // Si la réponse est paginée
        if (data.users) {
          setUsers(data.users)
        } else {
          setUsers(data)
        }
      }
    } catch (err) {
      console.error("Erreur lors de la récupération des utilisateurs:", err)
    }
  }

  const handleUserCreated = (newUser: User) => {
    setUsers([newUser, ...users])
    setShowForm(false)
  }

  useEffect(() => {
    const init = async () => {
      await fetchBackendStatus()
      await fetchUsers()
      setLoading(false)
    }
    init()
  }, [])

  const isBackendConnected = !backendStatus.includes("non")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
            🍊 Baby Chataigne
          </h1>
          <p className="text-lg text-muted-foreground">
            Un monorepo moderne avec Next.js + NestJS + Prisma
          </p>
        </div>

        {/* Status Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Statut du Backend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant={isBackendConnected ? "default" : "destructive"}>
                {isBackendConnected ? "Connecté" : "Déconnecté"}
              </Badge>
              <span className="text-sm text-muted-foreground">{backendStatus}</span>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Utilisateurs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Utilisateurs Vérifiés</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {users.filter(user => user.isVerified).length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Utilisateurs Actifs</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {users.filter(user => user.isActive).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mb-8">
          <Button 
            onClick={() => setShowForm(!showForm)}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            {showForm ? "Masquer le formulaire" : "Créer un nouvel utilisateur"}
          </Button>
        </div>

        {/* Registration Form */}
        {showForm && (
          <div className="mb-8">
            <UserRegistrationForm onSuccess={handleUserCreated} />
          </div>
        )}

        {/* Users List */}
        {loading ? (
          <Card>
            <CardContent className="flex items-center justify-center py-16">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Chargement des utilisateurs...</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <UserList users={users} />
        )}

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">⚡ Turborepo</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Monorepo optimisé avec caching intelligent
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">🔄 Next.js</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Frontend moderne avec App Router
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">🏗️ NestJS</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Backend robuste et scalable
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-lg">💾 Prisma</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                ORM type-safe pour la base de données
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}