// app/(dashboard)/layout.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [notifications, setNotifications] = useState(5)
  const pathname = usePathname()

  const menuItems = [
    { name: 'Dashboard', icon: '📊', path: '/dashboard', badge: 0 },
    { name: 'Projects', icon: '📁', path: '/dashboard/projects', badge: 3 },
    { name: 'Patients', icon: '👥', path: '/dashboard/patients', badge: 0 },
    { name: 'Appointments', icon: '📅', path: '/dashboard/appointments', badge: 8 },
    { name: 'Doctors', icon: '👨‍⚕️', path: '/dashboard/doctors', badge: 0 },
    { name: 'Reports', icon: '📈', path: '/dashboard/reports', badge: 2 },
    { name: 'Messages', icon: '💬', path: '/dashboard/messages', badge: 4 },
    { name: 'Settings', icon: '⚙️', path: '/dashboard/settings', badge: 0 }
  ]

  const quickActions = [
    { name: 'New Patient', icon: '➕', action: () => alert('Add new patient') },
    { name: 'Schedule', icon: '📅', action: () => alert('Schedule appointment') },
    { name: 'Generate Report', icon: '📊', action: () => alert('Generate report') }
  ]

  const getCurrentPageTitle = () => {
    const currentItem = menuItems.find(item => pathname === item.path)
    return currentItem ? currentItem.name : 'Dashboard'
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)'
    }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? '280px' : '80px',
        background: 'linear-gradient(135deg, #1a1f3c 0%, #2a1f4c 100%)',
        color: 'white',
        transition: 'all 0.3s ease',
        position: 'relative',
        boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        {/* Sidebar Header */}
        <div style={{
          padding: sidebarOpen ? '30px 20px' : '30px 10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'center'
        }}>
          {sidebarOpen ? (
            <>
              <h1 style={{
                fontSize: '24px',
                marginBottom: '5px',
                background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Max Hospital
              </h1>
              <p style={{ fontSize: '12px', opacity: 0.7 }}>Admin Dashboard</p>
            </>
          ) : (
            <h1 style={{ fontSize: '24px' }}>🏥</h1>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: 'absolute',
            right: '-12px',
            top: '70px',
            width: '24px',
            height: '24px',
            background: '#667eea',
            border: 'none',
            borderRadius: '50%',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            zIndex: 10
          }}
        >
          {sidebarOpen ? '←' : '→'}
        </button>

        {/* Menu Items */}
        <nav style={{ padding: '20px 10px' }}>
          {menuItems.map((item, index) => (
            <Link
              key={item.path}
              href={item.path}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  padding: sidebarOpen ? '12px 15px' : '12px 0',
                  margin: '5px 0',
                  borderRadius: '10px',
                  background: pathname === item.path ? 'rgba(102, 126, 234, 0.2)' : 'transparent',
                  color: pathname === item.path ? '#fff' : 'rgba(255,255,255,0.7)',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  if (pathname !== item.path) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (pathname !== item.path) {
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                <span style={{
                  fontSize: '20px',
                  marginRight: sidebarOpen ? '15px' : '0'
                }}>
                  {item.icon}
                </span>
                {sidebarOpen && (
                  <>
                    <span style={{ flex: 1 }}>{item.name}</span>
                    {item.badge > 0 && (
                      <span style={{
                        background: '#ff6b6b',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {!sidebarOpen && item.badge > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    width: '8px',
                    height: '8px',
                    background: '#ff6b6b',
                    borderRadius: '50%'
                  }} />
                )}
              </div>
            </Link>
          ))}
        </nav>

        {/* Quick Actions */}
        {sidebarOpen && (
          <div style={{
            padding: '20px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            marginTop: '20px'
          }}>
            <p style={{
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              opacity: 0.5,
              marginBottom: '15px'
            }}>
              Quick Actions
            </p>
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '10px',
                  marginBottom: '5px',
                  background: 'rgba(255,255,255,0.05)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                }}
              >
                <span>{action.icon}</span>
                <span style={{ fontSize: '14px' }}>{action.name}</span>
              </button>
            ))}
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: '#f8f9fa'
      }}>
        {/* Top Navbar */}
        <header style={{
          background: 'white',
          padding: '15px 30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          {/* Left side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <h2 style={{
              fontSize: '20px',
              color: '#333',
              fontWeight: '600'
            }}>
              {getCurrentPageTitle()}
            </h2>
            
            {/* Breadcrumb */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#999',
              fontSize: '14px'
            }}>
              <span>Dashboard</span>
              <span>›</span>
              <span style={{ color: '#667eea' }}>{getCurrentPageTitle()}</span>
            </div>
          </div>

          {/* Right side - User Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#999'
              }}>
                🔍
              </span>
              <input
                type="text"
                placeholder="Search..."
                style={{
                  padding: '10px 10px 10px 35px',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0',
                  fontSize: '14px',
                  width: '250px',
                  outline: 'none',
                  transition: 'all 0.3s'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#667eea'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e0e0e0'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>

            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => alert('Notifications panel')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '20px',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '5px'
                }}
              >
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
                    minWidth: '18px'
                  }}>
                    {notifications}
                  </span>
                )}
              </button>
            </div>

            {/* User Profile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '5px 10px',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f5f5f5'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
            }}
            onClick={() => alert('User profile clicked')}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                AD
              </div>
              <div style={{ display: sidebarOpen ? 'block' : 'none' }}>
                <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Admin User</div>
                <div style={{ fontSize: '12px', color: '#999' }}>admin@hospital.com</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div style={{
          flex: 1,
          padding: '30px',
          overflow: 'auto'
        }}>
          {children}
        </div>

        {/* Footer */}
        <footer style={{
          background: 'white',
          padding: '15px 30px',
          borderTop: '1px solid #e0e0e0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '13px',
          color: '#999'
        }}>
          <div>
            © 2024 Max Hospital Dashboard. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Help</span>
          </div>
        </footer>
      </main>

      {/* Mobile Menu Overlay */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
            display: 'none',
            zIndex: 1000
          }}
          id="mobile-menu-button"
        >
          ☰
        </button>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          aside {
            position: fixed !important;
            left: 0;
            top: 0;
            bottom: 0;
            z-index: 1000;
            transform: translateX(${sidebarOpen ? '0' : '-100%'});
          }
          
          #mobile-menu-button {
            display: flex !important;
            align-items: center;
            justify-content: center;
          }
          
          header input {
            width: 150px !important;
          }
        }
      `}</style>
    </div>
  )
}