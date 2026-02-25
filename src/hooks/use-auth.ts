// hooks/use-auth.ts
'use client'

import { useState, useEffect } from 'react'

interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'doctor' | 'nurse' | 'staff'
  avatar?: string
  department?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
}

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterData {
  name: string
  email: string
  password: string
  role?: string
  department?: string
}

export default function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    error: null
  })

  // Load user from localStorage on mount
  useEffect(() => {
    loadUserFromStorage()
  }, [])

  const loadUserFromStorage = () => {
    try {
      const storedUser = localStorage.getItem('user')
      const storedToken = localStorage.getItem('token')

      if (storedUser && storedToken) {
        setAuthState({
          user: JSON.parse(storedUser),
          token: storedToken,
          isLoading: false,
          error: null
        })
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false }))
      }
    } catch (error) {
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        error: 'Failed to load user data'
      })
    }
  }

  const login = async (credentials: LoginCredentials) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock validation
      if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required')
      }

      // Mock successful login
      if (credentials.email === 'admin@hospital.com' && credentials.password === 'admin123') {
        const user: User = {
          id: 1,
          name: 'Admin User',
          email: 'admin@hospital.com',
          role: 'admin',
          department: 'Administration'
        }
        const token = 'mock-jwt-token-' + Date.now()

        // Store in localStorage
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)

        setAuthState({
          user,
          token,
          isLoading: false,
          error: null
        })

        return { success: true, user }
      } 
      else if (credentials.email === 'doctor@hospital.com' && credentials.password === 'doctor123') {
        const user: User = {
          id: 2,
          name: 'Dr. Sarah Johnson',
          email: 'doctor@hospital.com',
          role: 'doctor',
          department: 'Cardiology'
        }
        const token = 'mock-jwt-token-' + Date.now()

        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)

        setAuthState({
          user,
          token,
          isLoading: false,
          error: null
        })

        return { success: true, user }
      }
      else {
        throw new Error('Invalid email or password')
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed'
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }

  const register = async (data: RegisterData) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Validate required fields
      if (!data.name || !data.email || !data.password) {
        throw new Error('Name, email and password are required')
      }

      if (data.password.length < 6) {
        throw new Error('Password must be at least 6 characters')
      }

      // Mock successful registration
      const user: User = {
        id: Math.floor(Math.random() * 1000),
        name: data.name,
        email: data.email,
        role: (data.role as any) || 'staff',
        department: data.department
      }
      const token = 'mock-jwt-token-' + Date.now()

      // Store in localStorage
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('token', token)

      setAuthState({
        user,
        token,
        isLoading: false,
        error: null
      })

      return { success: true, user }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed'
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }))
      return { success: false, error: errorMessage }
    }
  }

  const logout = () => {
    // Clear localStorage
    localStorage.removeItem('user')
    localStorage.removeItem('token')

    // Reset state
    setAuthState({
      user: null,
      token: null,
      isLoading: false,
      error: null
    })
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!authState.user) {
      return { success: false, error: 'No user logged in' }
    }

    setAuthState(prev => ({ ...prev, isLoading: true }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      const updatedUser = { ...authState.user, ...updates }

      // Update localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser))

      setAuthState({
        ...authState,
        user: updatedUser,
        isLoading: false
      })

      return { success: true, user: updatedUser }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Update failed'
      setAuthState(prev => ({ ...prev, isLoading: false }))
      return { success: false, error: errorMessage }
    }
  }

  const hasPermission = (allowedRoles: string[]) => {
    if (!authState.user) return false
    return allowedRoles.includes(authState.user.role)
  }

  const isAuthenticated = !!authState.user && !!authState.token

  return {
    // State
    user: authState.user,
    token: authState.token,
    isLoading: authState.isLoading,
    error: authState.error,
    isAuthenticated,

    // Actions
    login,
    register,
    logout,
    updateProfile,
    hasPermission,

    // Helpers
    isAdmin: authState.user?.role === 'admin',
    isDoctor: authState.user?.role === 'doctor',
    isNurse: authState.user?.role === 'nurse'
  }
}