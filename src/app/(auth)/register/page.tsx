// app/(auth)/register/page.tsx - ERROR FREE!
'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // FIXED: Added React.FormEvent type for e
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Registration Successful! (Demo)')
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '400px',
        border: '1px solid rgba(255,255,255,0.2)'
      }}>
        <h2 style={{
          fontSize: '32px',
          color: 'white',
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          Register
        </h2>
        
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '10px',
                border: 'none',
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '16px'
              }}
              placeholder="Full Name"
              required
            />
          </div>
          
          {/* Email Field */}
          <div style={{ marginBottom: '20px' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '10px',
                border: 'none',
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '16px'
              }}
              placeholder="Email"
              required
            />
          </div>
          
          {/* Password Field */}
          <div style={{ marginBottom: '20px' }}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '10px',
                border: 'none',
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '16px'
              }}
              placeholder="Password"
              required
            />
          </div>
          
          {/* Confirm Password Field */}
          <div style={{ marginBottom: '30px' }}>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '10px',
                border: 'none',
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '16px'
              }}
              placeholder="Confirm Password"
              required
            />
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(90deg, #ff6b6b, #4ecdc4)',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Register
          </button>
        </form>
        
        {/* Login Link */}
        <p style={{
          textAlign: 'center',
          marginTop: '20px',
          color: 'white'
        }}>
          Already have an account?{' '}
          <Link 
            href="/login" 
            style={{
              color: 'white',
              fontWeight: 'bold',
              textDecoration: 'underline'
            }}
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}