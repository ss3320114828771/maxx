// components/ui/button.tsx
'use client'

import { useState } from 'react'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'outline' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  loading?: boolean
  icon?: string
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  className?: string
}

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = ''
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const getVariantStyles = () => {
    switch(variant) {
      case 'primary':
        return {
          background: isPressed 
            ? '#5a67d8' 
            : isHovered 
              ? '#7690ea' 
              : '#667eea',
          color: 'white',
          border: 'none'
        }
      case 'secondary':
        return {
          background: isPressed 
            ? '#6b4f9c' 
            : isHovered 
              ? '#8b6fc9' 
              : '#764ba2',
          color: 'white',
          border: 'none'
        }
      case 'success':
        return {
          background: isPressed 
            ? '#3db6ae' 
            : isHovered 
              ? '#5ed3cb' 
              : '#4ecdc4',
          color: 'white',
          border: 'none'
        }
      case 'danger':
        return {
          background: isPressed 
            ? '#e85c5c' 
            : isHovered 
              ? '#ff7b7b' 
              : '#ff6b6b',
          color: 'white',
          border: 'none'
        }
      case 'warning':
        return {
          background: isPressed 
            ? '#e6b14a' 
            : isHovered 
              ? '#ffd16a' 
              : '#feca57',
          color: '#333',
          border: 'none'
        }
      case 'outline':
        return {
          background: isPressed 
            ? '#e8e8e8' 
            : isHovered 
              ? '#f5f5f5' 
              : 'transparent',
          color: '#667eea',
          border: '2px solid #667eea'
        }
      case 'ghost':
        return {
          background: isPressed 
            ? '#e8e8e8' 
            : isHovered 
              ? '#f5f5f5' 
              : 'transparent',
          color: '#666',
          border: 'none'
        }
      default:
        return {
          background: '#667eea',
          color: 'white',
          border: 'none'
        }
    }
  }

  const getSizeStyles = () => {
    switch(size) {
      case 'small':
        return {
          padding: '6px 12px',
          fontSize: '12px',
          borderRadius: '6px'
        }
      case 'medium':
        return {
          padding: '10px 20px',
          fontSize: '14px',
          borderRadius: '8px'
        }
      case 'large':
        return {
          padding: '14px 28px',
          fontSize: '16px',
          borderRadius: '10px'
        }
      default:
        return {
          padding: '10px 20px',
          fontSize: '14px',
          borderRadius: '8px'
        }
    }
  }

  const variantStyles = getVariantStyles()
  const sizeStyles = getSizeStyles()

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...variantStyles,
        ...sizeStyles,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: fullWidth ? '100%' : 'auto',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.3s ease',
        fontWeight: '500',
        outline: 'none',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={() => !disabled && !loading && setIsHovered(true)}
      onMouseLeave={() => {
        if (!disabled && !loading) {
          setIsHovered(false)
          setIsPressed(false)
        }
      }}
      onMouseDown={() => !disabled && !loading && setIsPressed(true)}
      onMouseUp={() => !disabled && !loading && setIsPressed(false)}
      className={className}
    >
      {/* Loading Spinner */}
      {loading && (
        <span style={{
          display: 'inline-block',
          width: size === 'small' ? '12px' : size === 'large' ? '20px' : '16px',
          height: size === 'small' ? '12px' : size === 'large' ? '20px' : '16px',
          border: '2px solid rgba(255,255,255,0.3)',
          borderTopColor: 'white',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      )}

      {/* Icon Left */}
      {!loading && icon && iconPosition === 'left' && (
        <span style={{ fontSize: size === 'small' ? '14px' : size === 'large' ? '20px' : '16px' }}>
          {icon}
        </span>
      )}

      {/* Button Text */}
      <span>{children}</span>

      {/* Icon Right */}
      {!loading && icon && iconPosition === 'right' && (
        <span style={{ fontSize: size === 'small' ? '14px' : size === 'large' ? '20px' : '16px' }}>
          {icon}
        </span>
      )}

      {/* Ripple Effect (on click) */}
      {isPressed && (
        <span style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          height: '100%',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: 'inherit',
          animation: 'ripple 0.5s ease-out'
        }} />
      )}
    </button>
  )
}

// Additional Button Components for specific use cases

export function IconButton({ 
  icon, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  label = ''
}: {
  icon: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  label?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      style={{
        width: size === 'small' ? '32px' : size === 'large' ? '48px' : '40px',
        height: size === 'small' ? '32px' : size === 'large' ? '48px' : '40px',
        borderRadius: '50%',
        background: variant === 'ghost' ? 'transparent' : '#667eea',
        color: variant === 'ghost' ? '#667eea' : 'white',
        border: variant === 'ghost' ? '2px solid #667eea' : 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        fontSize: size === 'small' ? '16px' : size === 'large' ? '24px' : '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'scale(1.1)'
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(102,126,234,0.4)'
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = 'none'
        }
      }}
    >
      {icon}
    </button>
  )
}

export function FloatingButton({
  icon,
  onClick,
  position = 'bottom-right',
  label = ''
}: {
  icon: string
  onClick?: () => void
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
  label?: string
}) {
  const getPosition = () => {
    switch(position) {
      case 'bottom-right': return { bottom: '20px', right: '20px' }
      case 'bottom-left': return { bottom: '20px', left: '20px' }
      case 'top-right': return { top: '20px', right: '20px' }
      case 'top-left': return { top: '20px', left: '20px' }
      default: return { bottom: '20px', right: '20px' }
    }
  }

  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        position: 'fixed',
        ...getPosition(),
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        fontSize: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(102,126,234,0.4)',
        transition: 'all 0.3s ease',
        zIndex: 1000
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)'
        e.currentTarget.style.boxShadow = '0 6px 25px rgba(102,126,234,0.6)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(102,126,234,0.4)'
      }}
    >
      {icon}
    </button>
  )
}

export function ButtonGroup({ children, direction = 'horizontal' }: {
  children: React.ReactNode
  direction?: 'horizontal' | 'vertical'
}) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: direction === 'horizontal' ? 'row' : 'column',
      gap: '8px',
      alignItems: direction === 'horizontal' ? 'center' : 'stretch'
    }}>
      {children}
    </div>
  )
}