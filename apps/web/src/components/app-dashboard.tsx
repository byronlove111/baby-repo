"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { UserRegistrationForm } from "@/components/user-registration-form"
import { User } from "@/types/user"

export function AppDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [showForm, setShowForm] = useState(false)

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/users")
      if (res.ok) {
        const data = await res.json()
        setUsers(data.users || data)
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
    fetchUsers()
  }, [])

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">🍊 Baby Chataigne</h1>
        <p className="text-gray-600">Gestion d&apos;utilisateurs</p>
      </div>

      <div className="mb-6 text-center">
        <Button 
          onClick={() => setShowForm(!showForm)}
          className="mb-4"
        >
          {showForm ? "Annuler" : "Ajouter un utilisateur"}
        </Button>
      </div>

      {showForm && (
        <div className="mb-8">
          <UserRegistrationForm onSuccess={handleUserCreated} />
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Utilisateurs ({users.length})</h2>
        {users.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Aucun utilisateur pour le moment</p>
        ) : (
          <div className="space-y-2">
            {users.map((user) => (
              <div key={user.id} className="border rounded-lg p-4 bg-white shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">{user.firstName} {user.lastName}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-500">
                  {user.phone && <div>📞 {user.phone}</div>}
                  {user.city && <div>📍 {user.city}</div>}
                  {user.profession && <div>💼 {user.profession}</div>}
                  {user.company && <div>🏢 {user.company}</div>}
                  {user.website && <div>🌐 <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{user.website}</a></div>}
                </div>
                
                {user.bio && (
                  <p className="text-sm text-gray-600 mt-2 italic">{user.bio}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}