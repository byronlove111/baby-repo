"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User } from "@/types/user"
import { UserProgress } from "@/types/progress"
import { 
  ArrowLeft, 
  Save, 
  CheckCircle, 
  TrendingUp,
  Loader2,
  Bell,
  BellOff
} from "lucide-react"

export default function NotificationsSettingsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [newsletter, setNewsletter] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetchUserData()
  }, [params.id])

  const fetchUserData = async () => {
    try {
      const [userRes, progressRes] = await Promise.all([
        fetch(`http://localhost:3001/api/users/${params.id}`),
        fetch(`http://localhost:3001/api/users/${params.id}/progress`)
      ])

      if (userRes.ok) {
        const userData = await userRes.json()
        setUser(userData)
        setNewsletter(userData.newsletter || false)
      }

      if (progressRes.ok) {
        const progressData = await progressRes.json()
        setProgress(progressData)
      }
    } catch (err) {
      console.error("Erreur lors du chargement:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const response = await fetch(`http://localhost:3001/api/users/${params.id}/settings/notifications`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newsletter }),
      })

      if (response.ok) {
        setSuccess(true)
        fetchUserData()
        
        setTimeout(() => {
          router.push('/')
        }, 2000)
      }
    } catch (err) {
      console.error("Erreur lors de la sauvegarde:", err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </CardHeader>
            <CardContent>
              <div className="h-10 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header avec navigation */}
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au dashboard
          </Button>
          
          {progress && (
            <Badge className="bg-blue-100 text-blue-700">
              Progress: {progress.percentage}%
            </Badge>
          )}
        </div>

        {/* Formulaire de notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  🔔 Notifications
                </CardTitle>
                <p className="text-gray-600 mt-2">Gérez vos préférences de notifications.</p>
              </div>
              
              {user && (
                <div className="text-right">
                  <div className="font-medium">{user.firstName} {user.lastName}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent>
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700">
                <CheckCircle className="h-5 w-5" />
                <span>✨ Préférences mises à jour avec succès ! Redirection...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  {newsletter ? (
                    <Bell className="h-5 w-5 text-blue-600" />
                  ) : (
                    <BellOff className="h-5 w-5 text-gray-400" />
                  )}
                  <div>
                    <Label className="text-base font-medium">Newsletter</Label>
                    <p className="text-sm text-gray-600">
                      Recevez nos dernières nouvelles et mises à jour
                    </p>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={() => setNewsletter(!newsletter)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    newsletter ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      newsletter ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => router.push('/')}
                >
                  Annuler
                </Button>
                
                <Button 
                  type="submit" 
                  disabled={saving}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Sauvegarder
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}