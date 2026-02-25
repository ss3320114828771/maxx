// app/(dashboard)/page.tsx - SUPER SIMPLE ERROR-FREE VERSION
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simple stats data
  const stats = [
    { title: 'Total Patients', value: '15,234', icon: '👥' },
    { title: 'Appointments', value: '89', icon: '📅' },
    { title: 'Doctors', value: '45', icon: '👨‍⚕️' },
    { title: 'Emergency', value: '12', icon: '🚑' },
  ]

  // Simple appointments
  const appointments = [
    { patient: 'John Smith', time: '09:00 AM', status: 'Confirmed' },
    { patient: 'Emily Davis', time: '10:30 AM', status: 'Pending' },
    { patient: 'Robert Wilson', time: '11:45 AM', status: 'In Progress' },
  ]

  // Simple activities
  const activities = [
    { text: 'Dr. Sarah completed surgery', time: '5 min ago' },
    { text: 'New patient admitted', time: '15 min ago' },
    { text: 'Lab reports ready', time: '25 min ago' },
  ]

  return (
    <div>
      {/* Simple Header */}
      <div style={{
        background: '#667eea',
        margin: '-20px -20px 20px -20px',
        padding: '30px 20px',
        color: 'white',
        borderRadius: '0 0 20px 20px'
      }}>
        <h1 style={{ fontSize: '24px', marginBottom: '5px' }}>
          Welcome back, Admin! 👋
        </h1>
        <p>Current Time: {currentTime}</p>
      </div>

      {/* Simple Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '15px',
        marginBottom: '25px'
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{
            background: 'white',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}>
            <div style={{ fontSize: '30px', marginBottom: '10px' }}>{stat.icon}</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stat.value}</div>
            <div style={{ fontSize: '14px', color: '#666' }}>{stat.title}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        marginBottom: '25px'
      }}>
        {/* Appointments */}
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Today's Appointments</h2>
          
          {appointments.map((apt, i) => (
            <div key={i} style={{
              padding: '10px',
              borderBottom: i < appointments.length - 1 ? '1px solid #eee' : 'none',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>{apt.patient}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>{apt.time}</div>
              </div>
              <span style={{
                padding: '3px 10px',
                background: apt.status === 'Confirmed' ? '#4ecdc420' : '#feca5720',
                color: apt.status === 'Confirmed' ? '#4ecdc4' : '#feca57',
                borderRadius: '12px',
                fontSize: '12px'
              }}>
                {apt.status}
              </span>
            </div>
          ))}

          <Link href="/dashboard/appointments" style={{
            display: 'block',
            textAlign: 'center',
            marginTop: '15px',
            color: '#667eea',
            textDecoration: 'none',
            fontSize: '14px'
          }}>
            View All →
          </Link>
        </div>

        {/* Recent Activities */}
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Recent Activities</h2>
          
          {activities.map((act, i) => (
            <div key={i} style={{
              padding: '10px',
              borderBottom: i < activities.length - 1 ? '1px solid #eee' : 'none',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <span>{act.text}</span>
              <span style={{ fontSize: '12px', color: '#999' }}>{act.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Simple Quick Actions */}
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Quick Actions</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px'
        }}>
          {['New Patient', 'Schedule', 'Reports', 'Emergency'].map((action, i) => (
            <button
              key={i}
              onClick={() => alert(`${action} clicked!`)}
              style={{
                padding: '15px',
                background: '#f5f5f5',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#667eea'
                e.currentTarget.style.color = 'white'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f5f5f5'
                e.currentTarget.style.color = 'inherit'
              }}
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}