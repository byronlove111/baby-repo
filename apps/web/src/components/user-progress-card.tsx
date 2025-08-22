"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User } from "@/types/user"
import { UserProgress, ProgressItem } from "@/types/progress"
import { 
  CheckCircle, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  TrendingUp 
} from "lucide-react"

interface UserProgressCardProps {
  user: User
}

export function UserProgressCard({ user }: UserProgressCardProps) {
  const router = useRouter()
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    fetchUserProgress()
  }, [user.id])

  const fetchUserProgress = async () => {
    try {
      const res = await fetch(`http://localhost:3001/api/users/${user.id}/progress`)
      if (res.ok) {
        const data = await res.json()
        setProgress(data)
      }
    } catch (err) {
      console.error("Erreur lors de la récupération du progress:", err)
    } finally {
      setLoading(false)
    }
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600 bg-green-100"
    if (percentage >= 50) return "text-orange-600 bg-orange-100"
    return "text-red-600 bg-red-100"
  }

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 80) return "bg-green-500"
    if (percentage >= 50) return "bg-orange-500"
    return "bg-red-500"
  }

  if (loading) {
    return (
      <Card className="animate-pulse">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-2 bg-gray-200 rounded w-full"></div>
        </CardContent>
      </Card>
    )
  }

  if (!progress) {
    return (
      <Card className="border-red-200">
        <CardContent className="p-4 text-center text-red-600">
          Impossible de charger le progress
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">
            {user.firstName} {user.lastName}
          </CardTitle>
          
          {/* 🎯 BADGE MAGIQUE DU PROGRESS */}
          <Badge className={`${getProgressColor(progress.percentage)} font-bold`}>
            {progress.percentage}%
          </Badge>
        </div>
        
        <div className="text-sm text-gray-600">{user.email}</div>
        
        {/* 🎯 BARRE DE PROGRESS MAGIQUE */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-500">
            <span>{progress.completed}/{progress.total} complétés</span>
            <span>{progress.missingItems.length} manquants</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(progress.percentage)}`}
              style={{ width: `${progress.percentage}%` }}
            />
          </div>

          {/* 🎯 PROGRESS PAR PRIORITÉ */}
          <div className="grid grid-cols-4 gap-1 mt-3">
            <div className="text-center">
              <div className="text-xs font-medium text-red-600">🔴 P1</div>
              <div className="text-xs text-gray-600">
                {progress.byPriority.P1.completed}/{progress.byPriority.P1.total}
              </div>
              <div className="text-xs font-bold text-red-600">
                {progress.byPriority.P1.percentage}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-medium text-orange-600">🟠 P2</div>
              <div className="text-xs text-gray-600">
                {progress.byPriority.P2.completed}/{progress.byPriority.P2.total}
              </div>
              <div className="text-xs font-bold text-orange-600">
                {progress.byPriority.P2.percentage}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-medium text-yellow-600">🟡 P3</div>
              <div className="text-xs text-gray-600">
                {progress.byPriority.P3.completed}/{progress.byPriority.P3.total}
              </div>
              <div className="text-xs font-bold text-yellow-600">
                {progress.byPriority.P3.percentage}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-medium text-green-600">🟢 P4</div>
              <div className="text-xs text-gray-600">
                {progress.byPriority.P4.completed}/{progress.byPriority.P4.total}
              </div>
              <div className="text-xs font-bold text-green-600">
                {progress.byPriority.P4.percentage}%
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* 🎯 ITEMS RÉCEMMENT COMPLÉTÉS */}
        {progress.completedItems.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 text-sm font-medium text-green-600 mb-2">
              <CheckCircle className="h-4 w-4" />
              Récemment complété
            </div>
            <div className="space-y-1">
              {progress.completedItems.slice(0, 2).map((item) => (
                <div key={item.property} className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                  ✓ {item.message}
                </div>
              ))}
              {progress.completedItems.length > 2 && (
                <div className="text-xs text-gray-500">
                  +{progress.completedItems.length - 2} autres...
                </div>
              )}
            </div>
          </div>
        )}

        {/* 🎯 ACTIONS PRIORITAIRES */}
        {progress.missingItems.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm font-medium text-orange-600">
                <TrendingUp className="h-4 w-4" />
                Actions prioritaires
              </div>
              
              {progress.missingItems.length > 3 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(!expanded)}
                  className="h-6 px-2 text-xs"
                >
                  {expanded ? (
                    <>Moins <ChevronUp className="h-3 w-3 ml-1" /></>
                  ) : (
                    <>+{progress.missingItems.length - 3} <ChevronDown className="h-3 w-3 ml-1" /></>
                  )}
                </Button>
              )}
            </div>
            
            <div className="space-y-2">
              {progress.missingItems
                .sort((a, b) => {
                  // Tri par priorité : P1 > P2 > P3 > P4
                  const priorityOrder = { P1: 1, P2: 2, P3: 3, P4: 4 };
                  return (priorityOrder[a.priority as keyof typeof priorityOrder] || 5) - 
                         (priorityOrder[b.priority as keyof typeof priorityOrder] || 5);
                })
                .slice(0, expanded ? undefined : 3)
                .map((item) => {
                  const getPriorityStyles = (priority: string) => {
                    switch (priority) {
                      case 'P1':
                        return {
                          bg: 'bg-red-50 border-red-200',
                          text: 'text-red-700',
                          icon: 'text-red-500',
                          button: 'text-red-600 hover:text-red-700',
                          emoji: '🔴'
                        };
                      case 'P2':
                        return {
                          bg: 'bg-orange-50 border-orange-200',
                          text: 'text-orange-700',
                          icon: 'text-orange-500',
                          button: 'text-orange-600 hover:text-orange-700',
                          emoji: '🟠'
                        };
                      case 'P3':
                        return {
                          bg: 'bg-yellow-50 border-yellow-200',
                          text: 'text-yellow-700',
                          icon: 'text-yellow-500',
                          button: 'text-yellow-600 hover:text-yellow-700',
                          emoji: '🟡'
                        };
                      case 'P4':
                        return {
                          bg: 'bg-green-50 border-green-200',
                          text: 'text-green-700',
                          icon: 'text-green-500',
                          button: 'text-green-600 hover:text-green-700',
                          emoji: '🟢'
                        };
                      default:
                        return {
                          bg: 'bg-gray-50 border-gray-200',
                          text: 'text-gray-700',
                          icon: 'text-gray-500',
                          button: 'text-gray-600 hover:text-gray-700',
                          emoji: '⚪'
                        };
                    }
                  };
                  
                  const styles = getPriorityStyles(item.priority);
                  
                  return (
                    <div key={item.property} className={`flex items-center justify-between ${styles.bg} border rounded-lg p-2`}>
                      <div className="flex items-center gap-2">
                        <span className="text-xs">{styles.emoji}</span>
                        <AlertCircle className={`h-3 w-3 ${styles.icon} flex-shrink-0`} />
                        <span className={`text-xs ${styles.text}`}>{item.message}</span>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-6 w-6 p-0 ${styles.button}`}
                        onClick={() => {
                          // 🎯 NAVIGATION MAGIQUE ! Redirection vers la page d'édition
                          router.push(`/users/${user.id}${item.link}`)
                        }}
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* 🎯 MESSAGE DE FÉLICITATIONS */}
        {progress.percentage === 100 && (
          <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-2xl mb-2">🎉</div>
            <div className="text-sm font-medium text-green-700">
              Profil 100% complété !
            </div>
            <div className="text-xs text-green-600">
              Bravo {user.firstName} ! 
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}