// components/dashboard/stats-cards.tsx
'use client'

import { useState, useEffect } from 'react'

interface StatsCardProps {
  title: string
  value: string | number
  icon: string
  color?: string
  trend?: number
  subtitle?: string
}

export default function StatsCards() {
  const [currentTime, setCurrentTime] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('today')

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const statsData = [
    {
      title: 'Total Patients',
      value: '15,234',
      icon: '👥',
      color: '#667eea',
      trend: 12,
      subtitle: 'vs last month'
    },
    {
      title: 'Appointments',
      value: '89',
      icon: '📅',
      color: '#4ecdc4',
      trend: 5,
      subtitle: 'today'
    },
    {
      title: 'Available Doctors',
      value: '45',
      icon: '👨‍⚕️',
      color: '#feca57',
      trend: 2,
      subtitle: 'on duty'
    },
    {
      title: 'Emergency Cases',
      value: '12',
      icon: '🚑',
      color: '#ff6b6b',
      trend: -3,
      subtitle: 'in queue'
    },
    {
      title: 'Revenue',
      value: '$234K',
      icon: '💰',
      color: '#9b59b6',
      trend: 18,
      subtitle: 'this month'
    },
    {
      title: 'Bed Occupancy',
      value: '78%',
      icon: '🛏️',
      color: '#3498db',
      trend: 5,
      subtitle: '112 total beds'
    }
  ]

  const periodOptions = [
    { label: 'Today', value: 'today' },
    { label: 'This Week', value: 'week' },
    { label: 'This Month', value: 'month' },
    { label: 'This Year', value: 'year' }
  ]

  return (
    <div>
      {/* Header with Time and Period Selector */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '25px',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '5px',
            color: '#333'
          }}>
            Dashboard Overview
          </h2>
          <p style={{ color: '#666', fontSize: '14px' }}>
            Last updated: {currentTime}
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '10px',
          background: 'white',
          padding: '5px',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          {periodOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setSelectedPeriod(option.value)}
              style={{
                padding: '8px 16px',
                border: 'none',
                borderRadius: '8px',
                background: selectedPeriod === option.value ? '#667eea' : 'transparent',
                color: selectedPeriod === option.value ? 'white' : '#666',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: selectedPeriod === option.value ? 'bold' : 'normal',
                transition: 'all 0.3s'
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Additional Stats Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '15px'
      }}>
        <SimpleStat label="New Patients Today" value="23" icon="🆕" />
        <SimpleStat label="Discharges" value="18" icon="🏠" />
        <SimpleStat label="Surgeries" value="7" icon="🔪" />
        <SimpleStat label="Lab Tests" value="156" icon="🔬" />
      </div>
    </div>
  )
}

// Individual Stats Card Component
function StatsCard({ title, value, icon, color, trend, subtitle }: StatsCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      style={{
        background: 'white',
        padding: '25px',
        borderRadius: '15px',
        boxShadow: isHovered ? '0 15px 35px rgba(0,0,0,0.1)' : '0 4px 15px rgba(0,0,0,0.05)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        borderLeft: `4px solid ${color}`,
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Icon */}
      <div style={{
        position: 'absolute',
        right: '10px',
        bottom: '10px',
        fontSize: '60px',
        opacity: 0.1,
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        transition: 'transform 0.3s'
      }}>
        {icon}
      </div>

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <span style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: `${color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px',
          color: color
        }}>
          {icon}
        </span>

        {trend !== undefined && (
          <span style={{
            display: 'flex',
            alignItems: 'center',
            gap: '3px',
            padding: '4px 8px',
            borderRadius: '20px',
            background: trend > 0 ? '#4ecdc420' : '#ff6b6b20',
            color: trend > 0 ? '#4ecdc4' : '#ff6b6b',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>

      {/* Value and Title */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#333',
          marginBottom: '5px'
        }}>
          {value}
        </div>
        <div style={{
          fontSize: '14px',
          color: '#666',
          fontWeight: '500'
        }}>
          {title}
        </div>
      </div>

      {/* Subtitle */}
      {subtitle && (
        <div style={{
          fontSize: '12px',
          color: '#999',
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: color
          }} />
          {subtitle}
        </div>
      )}

      {/* Hover Effect Line */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: isHovered ? '100%' : '0%',
        height: '3px',
        background: `linear-gradient(90deg, ${color}, transparent)`,
        transition: 'width 0.3s'
      }} />
    </div>
  )
}

// Simple Stat Component for bottom row
function SimpleStat({ label, value, icon }: { label: string, value: string, icon: string }) {
  return (
    <div style={{
      background: 'white',
      padding: '15px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    }}>
      <span style={{
        fontSize: '24px',
        background: '#f5f5f5',
        width: '45px',
        height: '45px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </span>
      <div>
        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>{value}</div>
        <div style={{ fontSize: '12px', color: '#666' }}>{label}</div>
      </div>
    </div>
  )
}