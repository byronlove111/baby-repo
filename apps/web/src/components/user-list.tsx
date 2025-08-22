"use client"

import { User, Calendar, MapPin, Building, Phone, Globe, Mail } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User as UserType } from "@/types/user"

interface UserListProps {
  users: UserType[]
}

export function UserList({ users }: UserListProps) {
  if (users.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <User className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground">Aucun utilisateur</h3>
          <p className="text-sm text-muted-foreground">Créez votre premier compte ci-dessus !</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Utilisateurs ({users.length})</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  )
}

function UserCard({ user }: { user: UserType }) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birth = new Date(dateOfBirth)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    
    return age
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">
              {user.firstName} {user.lastName}
            </CardTitle>
            <CardDescription className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {user.email}
            </CardDescription>
          </div>
          <div className="flex gap-1">
            {user.isVerified && (
              <Badge variant="default" className="text-xs">
                Vérifié
              </Badge>
            )}
            {user.isActive ? (
              <Badge variant="secondary" className="text-xs">
                Actif
              </Badge>
            ) : (
              <Badge variant="destructive" className="text-xs">
                Inactif
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {user.dateOfBirth && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{calculateAge(user.dateOfBirth)} ans</span>
          </div>
        )}

        {(user.city || user.country) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>
              {user.city && user.country ? `${user.city}, ${user.country}` :
               user.city || user.country}
            </span>
          </div>
        )}

        {user.profession && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building className="h-4 w-4" />
            <span>
              {user.profession}
              {user.company && ` chez ${user.company}`}
            </span>
          </div>
        )}

        {user.phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{user.phone}</span>
          </div>
        )}

        {user.website && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Globe className="h-4 w-4" />
            <a 
              href={user.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Site web
            </a>
          </div>
        )}

        {user.bio && (
          <p className="text-sm text-muted-foreground line-clamp-3 bg-muted/50 p-2 rounded text-justify">
            {user.bio}
          </p>
        )}

        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">
            Inscrit le {formatDate(user.createdAt)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}