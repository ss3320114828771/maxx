// components/dashboard/navbar.tsx - 100% ERROR FREE!
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showQuickActions, setShowQuickActions] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [notifications, setNotifications] = useState(5)
  const [currentTime, setCurrentTime] = useState('')
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)

    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(timer)
    }
  }, [])

  const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Projects', href: '/dashboard/projects', icon: '📁' },
    { name: 'Patients', href: '/dashboard/patients', icon: '👥' },
    { name: 'Appointments', href: '/dashboard/appointments', icon: '📅' },
    { name: 'Doctors', href: '/dashboard/doctors', icon: '👨‍⚕️' },
    { name: 'Reports', href: '/dashboard/reports', icon: '📈' },
  ]

  const quickActions = [
    { name: 'New Patient', icon: '➕', action: () => alert('Add new patient') },
    { name: 'Schedule', icon: '📅', action: () => alert('Schedule appointment') },
    { name: 'Message', icon: '💬', action: () => alert('Send message') },
  ]

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.1)' : 'none',
      transition: 'all 0.3s ease'
    }}>
      {/* Main container */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Left section - Logo and Desktop Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <h1 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: scrolled ? '#667eea' : 'white',
              transition: 'color 0.3s',
              margin: 0
            }}>
              Max Hospital
            </h1>
          </Link>

          {/* Desktop Menu Items */}
          <div style={{ display: 'flex', gap: '5px' }}>
            {menuItems.map((item) => (
              <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: pathname === item.href 
                    ? (scrolled ? '#667eea20' : 'rgba(255,255,255,0.2)')
                    : 'transparent',
                  color: scrolled 
                    ? (pathname === item.href ? '#667eea' : '#666')
                    : 'white',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (pathname !== item.href) {
                    e.currentTarget.style.background = scrolled ? '#f5f5f5' : 'rgba(255,255,255,0.1)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (pathname !== item.href) {
                    e.currentTarget.style.background = 'transparent'
                  }
                }}>
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right section - All the icons and profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Current Time */}
          <div style={{
            padding: '8px 15px',
            background: scrolled ? '#f5f5f5' : 'rgba(255,255,255,0.1)',
            borderRadius: '8px',
            color: scrolled ? '#666' : 'white',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            🕒 {currentTime}
          </div>

          {/* Quick Actions Button */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowQuickActions(!showQuickActions)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '8px',
                color: scrolled ? '#666' : 'white',
                fontSize: '20px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = scrolled ? '#f5f5f5' : 'rgba(255,255,255,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}>
              ⚡
            </button>

            {/* Quick Actions Dropdown */}
            {showQuickActions && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '10px',
                background: 'white',
                borderRadius: '10px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                padding: '10px',
                minWidth: '200px',
                zIndex: 1000
              }}>
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      action.action()
                      setShowQuickActions(false)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      width: '100%',
                      padding: '10px 15px',
                      border: 'none',
                      background: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: '#333',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#f5f5f5'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}>
                    <span style={{ fontSize: '18px' }}>{action.icon}</span>
                    <span>{action.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => alert('Notifications panel')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '8px',
                color: scrolled ? '#666' : 'white',
                fontSize: '20px',
                position: 'relative',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = scrolled ? '#f5f5f5' : 'rgba(255,255,255,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}>
              🔔
              {notifications > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  background: '#ff6b6b',
                  color: 'white',
                  fontSize: '11px',
                  padding: '2px 5px',
                  borderRadius: '10px',
                  minWidth: '18px',
                  textAlign: 'center'
                }}>
                  {notifications}
                </span>
              )}
            </button>
          </div>

          {/* User Profile */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '5px 10px',
                background: 'none',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                color: scrolled ? '#666' : 'white',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = scrolled ? '#f5f5f5' : 'rgba(255,255,255,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}>
              <div style={{
                width: '35px',
                height: '35px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                AD
              </div>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Admin</span>
              <span style={{ fontSize: '12px' }}>▼</span>
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '10px',
                background: 'white',
                borderRadius: '10px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                padding: '10px',
                minWidth: '200px',
                zIndex: 1000
              }}>
                <div style={{
                  padding: '15px',
                  borderBottom: '1px solid #f0f0f0',
                  marginBottom: '10px'
                }}>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>Admin User</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>admin@hospital.com</div>
                </div>

                {[
                  { name: 'Profile', icon: '👤', href: '/dashboard/profile' },
                  { name: 'Settings', icon: '⚙️', href: '/dashboard/settings' },
                  { name: 'Help', icon: '❓', href: '/dashboard/help' },
                ].map((item, index) => (
                  <Link key={index} href={item.href} style={{ textDecoration: 'none' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 15px',
                        borderRadius: '8px',
                        color: '#333',
                        transition: 'all 0.3s',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#f5f5f5'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                      }}
                      onClick={() => setShowProfileMenu(false)}>
                      <span>{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                  </Link>
                ))}

                <button
                  onClick={() => {
                    alert('Logged out')
                    setShowProfileMenu(false)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '10px 15px',
                    border: 'none',
                    background: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    color: '#ff6b6b',
                    marginTop: '10px',
                    borderTop: '1px solid #f0f0f0',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#fff5f5'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                  }}>
                  <span>🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '24px',
              color: scrolled ? '#666' : 'white',
              padding: '8px'
            }}>
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{
          display: 'none',
          background: 'white',
          padding: '20px',
          borderTop: '1px solid #f0f0f0'
        }}>
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 15px',
                  borderRadius: '8px',
                  color: pathname === item.href ? '#667eea' : '#666',
                  background: pathname === item.href ? '#f5f5f5' : 'transparent',
                  transition: 'all 0.3s'
                }}
                onClick={() => setIsOpen(false)}>
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
                <span>{item.name}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          button {
            display: block !important;
          }
          div[style*="gap: 5px"] {
            display: none !important;
          }
          div[style*="display: none"] {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  )
}