// components/dashboard/sidebar.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [showTeams, setShowTeams] = useState(true)
  const [showProjects, setShowProjects] = useState(true)
  const pathname = usePathname()

  const mainMenuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Projects', href: '/dashboard/projects', icon: '📁' },
    { name: 'Patients', href: '/dashboard/patients', icon: '👥' },
    { name: 'Appointments', href: '/dashboard/appointments', icon: '📅' },
    { name: 'Doctors', href: '/dashboard/doctors', icon: '👨‍⚕️' },
    { name: 'Messages', href: '/dashboard/messages', icon: '💬' },
    { name: 'Reports', href: '/dashboard/reports', icon: '📈' },
    { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
  ]

  const teamItems = [
    { name: 'Emergency Team', members: 12, active: true, color: '#ff6b6b' },
    { name: 'Cardiology', members: 8, active: true, color: '#4ecdc4' },
    { name: 'Neurology', members: 6, active: false, color: '#feca57' },
    { name: 'Pediatrics', members: 10, active: true, color: '#667eea' },
  ]

  const recentProjects = [
    { name: 'Patient Portal', progress: 75, color: '#4ecdc4' },
    { name: 'EMR System', progress: 45, color: '#feca57' },
    { name: 'Mobile App', progress: 90, color: '#ff6b6b' },
  ]

  return (
    <aside style={{
      width: collapsed ? '80px' : '280px',
      height: '100vh',
      background: 'linear-gradient(180deg, #1a1f3c 0%, #2a1f4c 100%)',
      color: 'white',
      position: 'sticky',
      top: 0,
      left: 0,
      transition: 'width 0.3s ease',
      overflowY: 'auto',
      overflowX: 'hidden',
      boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
    }}>
      {/* Sidebar Header */}
      <div style={{
        padding: collapsed ? '20px 0' : '20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between'
      }}>
        {!collapsed && (
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>Max Hospital</h2>
            <p style={{ margin: '5px 0 0', fontSize: '12px', opacity: 0.7 }}>Admin Dashboard</p>
          </div>
        )}
        {collapsed && <span style={{ fontSize: '24px' }}>🏥</span>}
        
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            color: 'white',
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
          }}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Main Menu */}
      <div style={{ padding: collapsed ? '10px 0' : '10px' }}>
        {mainMenuItems.map((item) => (
          <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: collapsed ? '0' : '12px',
                padding: collapsed ? '12px 0' : '12px 15px',
                margin: '2px 8px',
                borderRadius: '8px',
                background: pathname === item.href ? 'rgba(102, 126, 234, 0.2)' : 'transparent',
                color: pathname === item.href ? 'white' : 'rgba(255,255,255,0.7)',
                transition: 'all 0.3s',
                cursor: 'pointer',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                if (pathname !== item.href) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                }
              }}
              onMouseLeave={(e) => {
                if (pathname !== item.href) {
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              {!collapsed && <span style={{ fontSize: '14px' }}>{item.name}</span>}
              {pathname === item.href && (
                <span style={{
                  position: 'absolute',
                  right: '0',
                  width: '3px',
                  height: '20px',
                  background: '#667eea',
                  borderRadius: '3px 0 0 3px'
                }} />
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* Teams Section */}
      {!collapsed && (
        <div style={{ marginTop: '20px' }}>
          <div
            style={{
              padding: '10px 15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}
            onClick={() => setShowTeams(!showTeams)}
          >
            <span style={{ fontSize: '12px', textTransform: 'uppercase', opacity: 0.7 }}>Teams</span>
            <span>{showTeams ? '▼' : '▶'}</span>
          </div>

          {showTeams && (
            <div style={{ padding: '10px' }}>
              {teamItems.map((team, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    marginBottom: '2px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: team.active ? team.color : '#999'
                    }} />
                    <span style={{ fontSize: '14px' }}>{team.name}</span>
                  </div>
                  <span style={{ fontSize: '12px', opacity: 0.7 }}>{team.members}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Recent Projects */}
      {!collapsed && (
        <div style={{ marginTop: '20px' }}>
          <div
            style={{
              padding: '10px 15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}
            onClick={() => setShowProjects(!showProjects)}
          >
            <span style={{ fontSize: '12px', textTransform: 'uppercase', opacity: 0.7 }}>Recent Projects</span>
            <span>{showProjects ? '▼' : '▶'}</span>
          </div>

          {showProjects && (
            <div style={{ padding: '10px' }}>
              {recentProjects.map((project, index) => (
                <div
                  key={index}
                  style={{
                    padding: '10px',
                    borderRadius: '6px',
                    marginBottom: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontSize: '13px' }}>{project.name}</span>
                    <span style={{ fontSize: '11px', color: project.color }}>{project.progress}%</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '4px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${project.progress}%`,
                      height: '100%',
                      background: project.color,
                      borderRadius: '2px',
                      transition: 'width 0.3s'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* User Info at Bottom */}
      {!collapsed && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          right: '20px',
          padding: '15px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '10px',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold'
            }}>
              HS
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Hafiz Sajid</div>
              <div style={{ fontSize: '11px', opacity: 0.7 }}>Administrator</div>
            </div>
          </div>
        </div>
      )}

      {collapsed && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
        onClick={() => alert('Hafiz Sajid - Administrator')}>
          HS
        </div>
      )}
    </aside>
  )
}