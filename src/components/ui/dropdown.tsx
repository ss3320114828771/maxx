// components/ui/dropdown.tsx - COMPLETELY FIXED VERSION
'use client'

import { useState, useEffect, useRef } from 'react'

interface DropdownItem {
  label: string
  value: string
  icon?: string
  disabled?: boolean
  divider?: boolean
}

interface DropdownProps {
  trigger: React.ReactNode
  items: DropdownItem[]
  onSelect?: (item: DropdownItem) => void
  placement?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'
  width?: number
  darkMode?: boolean
  closeOnSelect?: boolean
  header?: React.ReactNode
  footer?: React.ReactNode
}

export default function Dropdown({
  trigger,
  items,
  onSelect,
  placement = 'bottom-left',
  width = 200,
  darkMode = false,
  closeOnSelect = true,
  header,
  footer
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<DropdownItem | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const getPlacementStyles = () => {
    switch(placement) {
      case 'bottom-left': return { top: '100%', left: 0, marginTop: '8px' }
      case 'bottom-right': return { top: '100%', right: 0, marginTop: '8px' }
      case 'top-left': return { bottom: '100%', left: 0, marginBottom: '8px' }
      case 'top-right': return { bottom: '100%', right: 0, marginBottom: '8px' }
      default: return { top: '100%', left: 0, marginTop: '8px' }
    }
  }

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return
    setSelectedItem(item)
    if (onSelect) onSelect(item)
    if (closeOnSelect) setIsOpen(false)
  }

  const theme = darkMode ? {
    background: '#2d3748',
    text: '#e2e8f0',
    hover: '#4a5568',
    border: '#4a5568',
    disabled: '#718096'
  } : {
    background: 'white',
    text: '#333',
    hover: '#f7fafc',
    border: '#e2e8f0',
    disabled: '#a0aec0'
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* Trigger */}
      <div ref={triggerRef} onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>
        {trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          style={{
            position: 'absolute',
            ...getPlacementStyles(),
            width,
            background: theme.background,
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            border: `1px solid ${theme.border}`,
            zIndex: 1000,
            overflow: 'hidden'
          }}
        >
          {/* Header */}
          {header && (
            <div style={{
              padding: '10px 15px',
              borderBottom: `1px solid ${theme.border}`,
              fontSize: '14px',
              fontWeight: 'bold',
              color: theme.text
            }}>
              {header}
            </div>
          )}

          {/* Items */}
          <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
            {items.map((item, index) => (
              <div key={index}>
                {item.divider ? (
                  <div style={{ height: '1px', background: theme.border, margin: '5px 0' }} />
                ) : (
                  <div
                    onClick={() => handleItemClick(item)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 15px',
                      cursor: item.disabled ? 'not-allowed' : 'pointer',
                      color: item.disabled ? theme.disabled : theme.text,
                      opacity: item.disabled ? 0.6 : 1,
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (!item.disabled) e.currentTarget.style.background = theme.hover
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    {item.icon && <span>{item.icon}</span>}
                    <span style={{ flex: 1, fontSize: '14px' }}>{item.label}</span>
                    {selectedItem?.value === item.value && <span style={{ color: '#667eea' }}>✓</span>}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          {footer && (
            <div style={{
              padding: '10px 15px',
              borderTop: `1px solid ${theme.border}`,
              fontSize: '13px',
              color: theme.text
            }}>
              {footer}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ========== SUPER SIMPLE SELECT DROPDOWN ==========

export function SimpleSelect({ 
  options, 
  value, 
  onChange,
  placeholder = 'Select...'
}: {
  options: { label: string; value: string }[]
  value?: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const selected = options.find(opt => opt.value === value)

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '10px',
          background: 'white',
          border: '1px solid #ddd',
          borderRadius: '5px',
          display: 'flex',
          justifyContent: 'space-between',
          cursor: 'pointer'
        }}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '5px',
          background: 'white',
          border: '1px solid #ddd',
          borderRadius: '5px',
          zIndex: 1000,
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          {options.map(opt => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value)
                setIsOpen(false)
              }}
              style={{
                padding: '10px',
                cursor: 'pointer',
                background: value === opt.value ? '#f0f0f0' : 'white'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
              onMouseLeave={(e) => e.currentTarget.style.background = value === opt.value ? '#f0f0f0' : 'white'}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ========== SUPER SIMPLE USER MENU ==========

export function UserMenu({ 
  user,
  onLogout 
}: {
  user: { name: string; email: string }
  onLogout: () => void
}) {
  const items: DropdownItem[] = [
    { label: 'Profile', value: 'profile', icon: '👤' },
    { label: 'Settings', value: 'settings', icon: '⚙️' },
    { label: 'Help', value: 'help', icon: '❓' },
    { divider: true, label: '', value: '' },
    { label: 'Logout', value: 'logout', icon: '🚪' }
  ]

  return (
    <Dropdown
      trigger={
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '5px 10px',
          background: '#f5f5f5',
          borderRadius: '20px',
          cursor: 'pointer'
        }}>
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: '#667eea',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {user.name[0]}
          </div>
          <span>{user.name}</span>
        </div>
      }
      items={items}
      onSelect={(item) => {
        if (item.value === 'logout') onLogout()
        else if (item.value) alert(`${item.label} clicked`)
      }}
      placement="bottom-right"
    />
  )
}

// ========== SUPER SIMPLE NOTIFICATIONS ==========

export function Notifications() {
  const [count, setCount] = useState(3)
  
  const notificationItems: DropdownItem[] = [
    { label: 'New patient registered', value: '1', icon: '🔔' },
    { label: 'Appointment scheduled', value: '2', icon: '🔔' },
    { label: 'Lab results ready', value: '3', icon: '🔔' }
  ]

  return (
    <Dropdown
      trigger={
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <span style={{ fontSize: '20px' }}>🔔</span>
          {count > 0 && (
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              background: '#ff6b6b',
              color: 'white',
              fontSize: '11px',
              padding: '2px 5px',
              borderRadius: '10px',
              minWidth: '15px',
              textAlign: 'center'
            }}>
              {count}
            </span>
          )}
        </div>
      }
      items={notificationItems}
      width={250}
      placement="bottom-right"
      header={<div style={{ fontWeight: 'bold' }}>Notifications</div>}
      footer={<div style={{ textAlign: 'center', color: '#667eea' }}>View all</div>}
      onSelect={(item) => alert(`Notification: ${item.label}`)}
    />
  )
}