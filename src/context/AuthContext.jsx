import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const USERS_KEY = 'auth-users'
const ACTIVE_USER_KEY = 'auth-active-user'

const loadJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (err) {
    console.warn('Auth storage parse error', err)
    return fallback
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadJson(USERS_KEY, []))
  const [user, setUser] = useState(() => loadJson(ACTIVE_USER_KEY, null))
  const [error, setError] = useState(null)

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(user))
  }, [user])

  const signup = ({ name, email, password }) => {
    setError(null)
    const trimmedEmail = email.trim().toLowerCase()
    if (users.some((u) => u.email === trimmedEmail)) {
      setError('Account already exists for this email.')
      return false
    }
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `user-${Date.now()}`
    const newUser = {
      id,
      name: name.trim() || 'Shopper',
      email: trimmedEmail,
      password,
    }
    setUsers((prev) => [...prev, newUser])
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email })
    return true
  }

  const login = ({ email, password }) => {
    setError(null)
    const trimmedEmail = email.trim().toLowerCase()
    const match = users.find((u) => u.email === trimmedEmail && u.password === password)
    if (!match) {
      setError('Invalid email or password.')
      return false
    }
    setUser({ id: match.id, name: match.name, email: match.email })
    return true
  }

  const logout = () => setUser(null)

  const value = useMemo(
    () => ({
      user,
      error,
      signup,
      login,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user, error],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

