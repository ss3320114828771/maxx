// lib/auth.ts
'use client'

// Types
export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'doctor' | 'nurse' | 'staff' | 'patient'
  department?: string
  avatar?: string
  phone?: string
  createdAt: string
  lastLogin?: string
}

export interface AuthResponse {
  success: boolean
  user?: User
  token?: string
  error?: string
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  name: string
  email: string
  password: string
  role?: string
  department?: string
  phone?: string
}

// Mock user database
const users: User[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@hospital.com',
    role: 'admin',
    department: 'Administration',
    createdAt: '2024-01-01',
    lastLogin: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Dr. Sarah Johnson',
    email: 'sarah@hospital.com',
    role: 'doctor',
    department: 'Cardiology',
    phone: '+1234567890',
    createdAt: '2024-01-15'
  },
  {
    id: 3,
    name: 'Nurse Emily',
    email: 'emily@hospital.com',
    role: 'nurse',
    department: 'Emergency',
    createdAt: '2024-02-01'
  }
]

// Token management
const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'
const REMEMBER_KEY = 'remember_me'

// ========== CORE AUTH FUNCTIONS ==========

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  try {
    // Validate input
    if (!credentials.email || !credentials.password) {
      return {
        success: false,
        error: 'Email and password are required'
      }
    }

    // Simulate API call
    await simulateDelay(800)

    // Find user (in real app, this would be a database query)
    const user = users.find(u => u.email === credentials.email)

    // Check credentials (in real app, verify hashed password)
    if (!user || !validatePassword(credentials.password, user.email)) {
      return {
        success: false,
        error: 'Invalid email or password'
      }
    }

    // Generate token
    const token = generateToken(user)

    // Update last login
    user.lastLogin = new Date().toISOString()

    // Store session
    storeSession(user, token, credentials.remember || false)

    return {
      success: true,
      user,
      token
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Login failed'
    }
  }
}

export async function register(data: RegisterData): Promise<AuthResponse> {
  try {
    // Validate input
    if (!data.name || !data.email || !data.password) {
      return {
        success: false,
        error: 'Name, email and password are required'
      }
    }

    if (data.password.length < 6) {
      return {
        success: false,
        error: 'Password must be at least 6 characters'
      }
    }

    if (!isValidEmail(data.email)) {
      return {
        success: false,
        error: 'Invalid email format'
      }
    }

    // Simulate API call
    await simulateDelay(1000)

    // Check if user already exists
    if (users.some(u => u.email === data.email)) {
      return {
        success: false,
        error: 'User already exists with this email'
      }
    }

    // Create new user
    const newUser: User = {
      id: users.length + 1,
      name: data.name,
      email: data.email,
      role: (data.role as any) || 'staff',
      department: data.department,
      phone: data.phone,
      createdAt: new Date().toISOString()
    }

    // In real app, save to database
    users.push(newUser)

    // Generate token
    const token = generateToken(newUser)

    // Store session
    storeSession(newUser, token, false)

    return {
      success: true,
      user: newUser,
      token
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Registration failed'
    }
  }
}

export async function logout(): Promise<void> {
  // Clear all storage
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(REMEMBER_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
}

export function getCurrentUser(): User | null {
  try {
    // Check localStorage first (remember me)
    let userStr = localStorage.getItem(USER_KEY)
    
    // If not in localStorage, check sessionStorage
    if (!userStr) {
      userStr = sessionStorage.getItem(USER_KEY)
    }

    if (!userStr) return null

    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function getToken(): string | null {
  // Check localStorage first
  let token = localStorage.getItem(TOKEN_KEY)
  
  // If not in localStorage, check sessionStorage
  if (!token) {
    token = sessionStorage.getItem(TOKEN_KEY)
  }

  return token
}

export function isAuthenticated(): boolean {
  return !!getToken() && !!getCurrentUser()
}

export function hasRole(allowedRoles: string[]): boolean {
  const user = getCurrentUser()
  if (!user) return false
  return allowedRoles.includes(user.role)
}

export function isAdmin(): boolean {
  return hasRole(['admin'])
}

export function isDoctor(): boolean {
  return hasRole(['doctor'])
}

export function isNurse(): boolean {
  return hasRole(['nurse'])
}

// ========== HELPER FUNCTIONS ==========

function validatePassword(password: string, email: string): boolean {
  // Mock password validation
  // In real app, this would check hashed password
  const mockPasswords: Record<string, string> = {
    'admin@hospital.com': 'admin123',
    'sarah@hospital.com': 'doctor123',
    'emily@hospital.com': 'nurse123'
  }
  return mockPasswords[email] === password
}

function generateToken(user: User): string {
  // Generate mock JWT token
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({
    id: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  }))
  const signature = btoa('mock-signature-' + Date.now())
  return `${header}.${payload}.${signature}`
}

function storeSession(user: User, token: string, remember: boolean): void {
  const storage = remember ? localStorage : sessionStorage
  
  storage.setItem(TOKEN_KEY, token)
  storage.setItem(USER_KEY, JSON.stringify(user))
  
  if (remember) {
    localStorage.setItem(REMEMBER_KEY, 'true')
  }
}

function simulateDelay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// ========== TOKEN VALIDATION ==========

export function validateToken(token: string): boolean {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false

    const payload = JSON.parse(atob(parts[1]))
    
    // Check expiration
    if (payload.exp && payload.exp < Date.now()) {
      return false
    }

    return true
  } catch {
    return false
  }
}

export function decodeToken(token: string): any {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    return JSON.parse(atob(parts[1]))
  } catch {
    return null
  }
}

// ========== PERMISSIONS ==========

export const permissions = {
  admin: ['*'], // All permissions
  doctor: [
    'view_patients',
    'edit_patients',
    'view_appointments',
    'edit_appointments',
    'view_records',
    'edit_records',
    'prescribe_medication'
  ],
  nurse: [
    'view_patients',
    'view_appointments',
    'update_vitals',
    'administer_medication'
  ],
  staff: [
    'view_patients',
    'view_appointments',
    'schedule_appointments'
  ],
  patient: [
    'view_own_records',
    'view_own_appointments'
  ]
}

export function hasPermission(permission: string): boolean {
  const user = getCurrentUser()
  if (!user) return false
  
  if (user.role === 'admin') return true
  
  const userPermissions = permissions[user.role] || []
  return userPermissions.includes(permission) || userPermissions.includes('*')
}

export function hasAnyPermission(permissionList: string[]): boolean {
  return permissionList.some(permission => hasPermission(permission))
}

export function hasAllPermissions(permissionList: string[]): boolean {
  return permissionList.every(permission => hasPermission(permission))
}

// ========== SESSION MANAGEMENT ==========

export function refreshSession(): void {
  const user = getCurrentUser()
  const token = getToken()
  
  if (user && token && validateToken(token)) {
    // Refresh token (in real app, call refresh endpoint)
    const newToken = generateToken(user)
    
    const remember = localStorage.getItem(REMEMBER_KEY) === 'true'
    storeSession(user, newToken, remember)
  }
}

export function clearSession(): void {
  localStorage.clear()
  sessionStorage.clear()
}

// ========== EXPORTS ==========

export default {
  login,
  register,
  logout,
  getCurrentUser,
  getToken,
  isAuthenticated,
  hasRole,
  isAdmin,
  isDoctor,
  isNurse,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  validateToken,
  decodeToken,
  refreshSession,
  clearSession,
  permissions
}