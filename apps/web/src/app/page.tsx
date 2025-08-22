'use client'

import React, { useEffect, useState } from 'react'

interface User {
  id: number
  email: string
  name?: string
  createdAt: string
  posts: any[]
}

export default function Home() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState<User[]>([])
  const [newUserEmail, setNewUserEmail] = useState('')
  const [newUserName, setNewUserName] = useState('')

  const fetchBackendStatus = async () => {
    try {
      const res = await fetch('http://localhost:3001/api')
      const data = await res.json()
      setMessage(data.message || 'Backend connected!')
    } catch (err) {
      setMessage('Backend not connected')
    }
  }

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/users')
      const data = await res.json()
      setUsers(data)
    } catch (err) {
      console.error('Failed to fetch users:', err)
    }
  }

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newUserEmail) return

    try {
      const res = await fetch('http://localhost:3001/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: newUserEmail,
          name: newUserName || undefined,
        }),
      })
      
      if (res.ok) {
        setNewUserEmail('')
        setNewUserName('')
        fetchUsers()
      }
    } catch (err) {
      console.error('Failed to create user:', err)
    }
  }

  useEffect(() => {
    const init = async () => {
      await fetchBackendStatus()
      await fetchUsers()
      setLoading(false)
    }
    init()
  }, [])

  return (
    <main className="container">
      <div className="hero">
        <h1>🍊 Baby Chataigne</h1>
        <p>Un monorepo moderne avec Next.js + NestJS + Prisma</p>
        
        <div className="status-card">
          <h2>Backend Status</h2>
          {loading ? (
            <div className="loading">Connecting...</div>
          ) : (
            <div className={message.includes('not') ? 'error' : 'success'}>
              {message}
            </div>
          )}
        </div>

        <div className="demo-section">
          <h2>🧪 Demo: User Management</h2>
          
          <div className="user-form">
            <h3>Create New User</h3>
            <form onSubmit={createUser}>
              <input
                type="email"
                placeholder="Email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Name (optional)"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
              />
              <button type="submit">Add User</button>
            </form>
          </div>

          <div className="users-list">
            <h3>Users ({users.length})</h3>
            {users.length === 0 ? (
              <p>No users yet. Create one above!</p>
            ) : (
              <div className="users-grid">
                {users.map((user) => (
                  <div key={user.id} className="user-card">
                    <h4>{user.name || 'Unnamed User'}</h4>
                    <p>{user.email}</p>
                    <small>Created: {new Date(user.createdAt).toLocaleDateString()}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="features">
          <div className="feature">
            <h3>⚡ Turborepo</h3>
            <p>Monorepo optimisé avec caching intelligent</p>
          </div>
          <div className="feature">
            <h3>🔄 Next.js</h3>
            <p>Frontend moderne avec App Router</p>
          </div>
          <div className="feature">
            <h3>🏗️ NestJS</h3>
            <p>Backend robuste et scalable</p>
          </div>
          <div className="feature">
            <h3>💾 Prisma</h3>
            <p>ORM type-safe pour la base de données</p>
          </div>
        </div>
      </div>
    </main>
  )
}