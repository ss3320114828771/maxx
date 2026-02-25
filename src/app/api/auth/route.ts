// app/api/auth/route.ts
import { NextResponse } from 'next/server'

// Mock user database (in real app, this would be a real database)
const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@maxhospital.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Dr. Sarah Johnson',
    email: 'sarah@maxhospital.com',
    password: 'doctor123',
    role: 'doctor'
  },
  {
    id: 3,
    name: 'Nurse Emily',
    email: 'emily@maxhospital.com',
    password: 'nurse123',
    role: 'nurse'
  }
]

// POST /api/auth/login
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, action } = body

    // Handle different auth actions
    switch(action) {
      case 'login':
        return handleLogin(email, password)
      
      case 'register':
        return handleRegister(body)
      
      case 'logout':
        return handleLogout()
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET /api/auth/me - Get current user
export async function GET(request: Request) {
  try {
    // Get token from header
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      )
    }

    // In real app, verify JWT token here
    // For demo, return mock user
    return NextResponse.json({
      id: 1,
      name: 'Admin User',
      email: 'admin@maxhospital.com',
      role: 'admin'
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 401 }
    )
  }
}

// Login handler
function handleLogin(email: string, password: string) {
  // Find user by email
  const user = users.find(u => u.email === email)

  // Check if user exists and password matches
  if (!user || user.password !== password) {
    return NextResponse.json(
      { error: 'Invalid email or password' },
      { status: 401 }
    )
  }

  // In real app, generate JWT token here
  const token = 'mock-jwt-token-' + Date.now()

  // Return user data (without password)
  return NextResponse.json({
    success: true,
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  })
}

// Register handler
function handleRegister(body: any) {
  const { name, email, password, role = 'user' } = body

  // Validate required fields
  if (!name || !email || !password) {
    return NextResponse.json(
      { error: 'Name, email and password are required' },
      { status: 400 }
    )
  }

  // Check if user already exists
  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    return NextResponse.json(
      { error: 'User already exists' },
      { status: 409 }
    )
  }

  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password, // In real app, hash password!
    role
  }

  // Add to "database"
  users.push(newUser)

  // Return success
  return NextResponse.json({
    success: true,
    message: 'User registered successfully',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    }
  }, { status: 201 })
}

// Logout handler
function handleLogout() {
  // In real app, invalidate token
  return NextResponse.json({
    success: true,
    message: 'Logged out successfully'
  })
}