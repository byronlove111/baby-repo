"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { UserRegistrationForm } from "@/components/user-registration-form"
import { UserProgressCard } from "@/components/user-progress-card"
import { User } from "@/types/user"
import { UserProgress } from "@/types/progress"
import { 
  Users, 
  TrendingUp, 
  Target, 
  Award,
  Plus,
  Sparkles
} from "lucide-react"

export function AppDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [showForm, setShowForm] = useState(false)
  const [globalStats, setGlobalStats] = useState({
    totalUsers: 0,
    averageProgress: 0,
    completedProfiles: 0,
    topPerformers: 0
  })

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/users")
      if (res.ok) {
        const data = await res.json()
        const userData = data.users || data
        setUsers(userData)
        
        // Calculer les stats globales (on pourrait avoir un endpoint dédié)
        calculateGlobalStats(userData)
      }
    } catch (err) {
      console.error("Erreur lors de la récupération des utilisateurs:", err)
    }
  }

  const calculateGlobalStats = async (users: User[]) => {
    try {
      const progressPromises = users.map(user => 
        fetch(`http://localhost:3001/api/users/${user.id}/progress`)
          .then(res => res.ok ? res.json() : null)
          .catch(() => null)
      )
      
      const progressResults = await Promise.all(progressPromises)
      const validProgress = progressResults.filter(Boolean) as UserProgress[]
      
      const averageProgress = validProgress.length > 0 
        ? Math.round(validProgress.reduce((sum, p) => sum + p.percentage, 0) / validProgress.length)
        : 0
      
      const completedProfiles = validProgress.filter(p => p.percentage === 100).length
      const topPerformers = validProgress.filter(p => p.percentage >= 80).length

      setGlobalStats({
        totalUsers: users.length,
        averageProgress,
        completedProfiles,
        topPerformers
      })
    } catch (err) {
      console.error("Erreur lors du calcul des stats:", err)
    }
  }

  const handleUserCreated = (newUser: User) => {
    setUsers([newUser, ...users])
    setShowForm(false)
    // Recalculer les stats
    fetchUsers()
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* 🎯 HEADER MAGIQUE */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🍊 Baby Chataigne
          </h1>
          <p className="text-lg text-gray-600 mb-2">Système de Progress Auto-Magique avec Decorators</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Sparkles className="h-4 w-4" />
            <span>Chaque propriété s&apos;enregistre automatiquement</span>
            <Sparkles className="h-4 w-4" />
          </div>
        </div>

        {/* 🎯 STATS GLOBALES MAGIQUES */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Utilisateurs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{globalStats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Progress Moyen</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{globalStats.averageProgress}%</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profils 100%</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{globalStats.completedProfiles}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{globalStats.topPerformers}</div>
              <p className="text-xs text-muted-foreground">≥80% complété</p>
            </CardContent>
          </Card>
        </div>

        {/* 🎯 BOUTON D'ACTION */}
        <div className="flex justify-center mb-8">
          <Button 
            onClick={() => setShowForm(!showForm)}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            {showForm ? "Fermer le formulaire" : "Ajouter un utilisateur"}
          </Button>
        </div>

        {/* 🎯 FORMULAIRE MAGIQUE */}
        {showForm && (
          <div className="mb-8 max-w-4xl mx-auto">
            <UserRegistrationForm onSuccess={handleUserCreated} />
          </div>
        )}

        {/* 🎯 GRILLE DE PROGRESS CARDS MAGIQUES */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Progress des Utilisateurs</h2>
            <Badge variant="outline" className="text-sm">
              {users.length} utilisateur{users.length > 1 ? 's' : ''}
            </Badge>
          </div>
          
          {users.length === 0 ? (
            <Card className="text-center py-16">
              <CardContent>
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-xl font-semibold mb-2">Aucun utilisateur pour le moment</h3>
                <p className="text-gray-600">Créez votre premier utilisateur pour voir la magie des decorators en action !</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {users.map((user) => (
                <UserProgressCard key={user.id} user={user} />
              ))}
            </div>
          )}
        </div>

        {/* 🎯 FOOTER MAGIQUE */}
        <div className="mt-16 text-center text-sm text-gray-500">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-4 w-4" />
            <span>Powered by TypeScript Decorators Magic</span>
            <Sparkles className="h-4 w-4" />
          </div>
          <p>Chaque @TrackProgress() s&apos;auto-enregistre dans le système ✨</p>
        </div>
      </div>
    </div>
  )
}