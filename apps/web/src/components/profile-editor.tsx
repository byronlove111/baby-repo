"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User } from "@/types/user"
import { UserProgress } from "@/types/progress"
import { 
  ArrowLeft, 
  Save, 
  CheckCircle, 
  TrendingUp,
  Loader2
} from "lucide-react"

interface ProfileEditorProps {
  userId: string
  section: string
  title: string
  description: string
  fields: {
    key: string
    label: string
    type: 'text' | 'email' | 'date' | 'textarea' | 'select'
    placeholder?: string
    options?: { value: string; label: string }[]
  }[]
}

export function ProfileEditor({ userId, section, title, description, fields }: ProfileEditorProps) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetchUserData()
  }, [userId])

  const fetchUserData = async () => {
    try {
      const [userRes, progressRes] = await Promise.all([
        fetch(`http://localhost:3001/api/users/${userId}`),
        fetch(`http://localhost:3001/api/users/${userId}/progress`)
      ])

      if (userRes.ok) {
        const userData = await userRes.json()
        setUser(userData)
        
        // Pré-remplir le formulaire avec les données existantes
        const initialData: Record<string, any> = {}
        fields.forEach(field => {
          initialData[field.key] = userData[field.key] || ''
        })
        setFormData(initialData)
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
      // Nettoyer les champs vides
      const cleanedData = Object.fromEntries(
        Object.entries(formData).filter(([_, value]) => 
          value !== '' && value !== null && value !== undefined
        )
      )

      const response = await fetch(`http://localhost:3001/api/users/${userId}/${section}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cleanedData),
      })

      if (response.ok) {
        setSuccess(true)
        // Actualiser le progress
        fetchUserData()
        
        // Rediriger vers le dashboard après 2 secondes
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

  const handleInputChange = (key: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }))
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
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-10 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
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

        {/* Formulaire d'édition */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{title}</CardTitle>
                <p className="text-gray-600 mt-2">{description}</p>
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
                <span>✨ Profil mis à jour avec succès ! Redirection...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {fields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={field.key} className="text-sm font-medium">
                    {field.label}
                  </Label>
                  
                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.key}
                      className="w-full p-3 border rounded-lg resize-none h-24"
                      placeholder={field.placeholder}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      id={field.key}
                      className="w-full p-3 border rounded-lg"
                      value={formData[field.key] || ''}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                    >
                      <option value="">Sélectionner...</option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id={field.key}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                    />
                  )}
                </div>
              ))}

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

        {/* Progress actuel */}
        {progress && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5" />
                Votre Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>{progress.completed}/{progress.total} complétés</span>
                  <span className="font-medium">{progress.percentage}%</span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      progress.percentage >= 80 ? 'bg-green-500' :
                      progress.percentage >= 50 ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>
                
                {progress.missingItems.length > 0 && (
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Prochaines étapes:</span>
                    <ul className="mt-1 list-disc list-inside">
                      {progress.missingItems.slice(0, 3).map((item) => (
                        <li key={item.property}>{item.message}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}