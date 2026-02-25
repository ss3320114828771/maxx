// components/ui/modal.tsx
'use client'

import { useState, useEffect } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'small' | 'medium' | 'large' | 'full'
  showCloseButton?: boolean
  closeOnClickOutside?: boolean
  footer?: React.ReactNode
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'medium',
  showCloseButton = true,
  closeOnClickOutside = true,
  footer
}: ModalProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleClose = () => {
    setIsAnimating(false)
    setTimeout(() => {
      onClose()
    }, 200)
  }

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnClickOutside && e.target === e.currentTarget) {
      handleClose()
    }
  }

  const getSizeStyles = () => {
    switch(size) {
      case 'small':
        return { maxWidth: '400px' }
      case 'medium':
        return { maxWidth: '600px' }
      case 'large':
        return { maxWidth: '800px' }
      case 'full':
        return { width: '90%', maxWidth: '1200px' }
      default:
        return { maxWidth: '600px' }
    }
  }

  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}
    >
      {/* Overlay */}
      <div
        onClick={handleOverlayClick}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(4px)',
          animation: isAnimating ? 'fadeIn 0.2s ease' : 'fadeOut 0.2s ease'
        }}
      />

      {/* Modal Content */}
      <div
        style={{
          position: 'relative',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          width: '100%',
          ...getSizeStyles(),
          margin: '20px',
          maxHeight: '90vh',
          overflow: 'hidden',
          animation: isAnimating ? 'slideIn 0.3s ease' : 'slideOut 0.2s ease',
          zIndex: 10000
        }}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 20px',
            borderBottom: '1px solid #e0e0e0'
          }}>
            {title && (
              <h2 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#333',
                margin: 0
              }}>
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={handleClose}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#999',
                  padding: '0 8px',
                  lineHeight: 1,
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#ff6b6b'
                  e.currentTarget.style.transform = 'scale(1.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#999'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                ×
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div style={{
          padding: '20px',
          overflowY: 'auto',
          maxHeight: 'calc(90vh - 130px)'
        }}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div style={{
            padding: '16px 20px',
            borderTop: '1px solid #e0e0e0',
            background: '#f8f9fa'
          }}>
            {footer}
          </div>
        )}
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(30px);
          }
        }
      `}</style>
    </div>
  )
}

// ========== CONFIRMATION MODAL ==========

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger'
}: ConfirmModalProps) {
  const getVariantColors = () => {
    switch(variant) {
      case 'danger':
        return { background: '#ff6b6b', hover: '#ff5252' }
      case 'warning':
        return { background: '#feca57', hover: '#fdb44b' }
      case 'info':
        return { background: '#667eea', hover: '#5a67d8' }
      default:
        return { background: '#ff6b6b', hover: '#ff5252' }
    }
  }

  const colors = getVariantColors()

  const footer = (
    <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
      <button
        onClick={onClose}
        style={{
          padding: '10px 20px',
          background: 'white',
          color: '#666',
          border: '1px solid #ddd',
          borderRadius: '6px',
          fontSize: '14px',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f5f5f5'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'white'
        }}
      >
        {cancelText}
      </button>
      <button
        onClick={() => {
          onConfirm()
          onClose()
        }}
        style={{
          padding: '10px 20px',
          background: colors.background,
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = colors.hover
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = colors.background
        }}
      >
        {confirmText}
      </button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="small"
      footer={footer}
    >
      <div style={{ textAlign: 'center', padding: '10px' }}>
        {variant === 'danger' && <span style={{ fontSize: '48px' }}>⚠️</span>}
        {variant === 'warning' && <span style={{ fontSize: '48px' }}>⚠️</span>}
        {variant === 'info' && <span style={{ fontSize: '48px' }}>ℹ️</span>}
        <p style={{ color: '#666', lineHeight: '1.6', marginTop: '10px' }}>
          {message}
        </p>
      </div>
    </Modal>
  )
}

// ========== FORM MODAL ==========

interface FormModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  title?: string
  children: React.ReactNode
  submitText?: string
  cancelText?: string
}

export function FormModal({
  isOpen,
  onClose,
  onSubmit,
  title = 'Form',
  children,
  submitText = 'Submit',
  cancelText = 'Cancel'
}: FormModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    const data = Object.fromEntries(formData)
    onSubmit(data)
  }

  const footer = (
    <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
      <button
        type="button"
        onClick={onClose}
        style={{
          padding: '10px 20px',
          background: 'white',
          color: '#666',
          border: '1px solid #ddd',
          borderRadius: '6px',
          fontSize: '14px',
          cursor: 'pointer'
        }}
      >
        {cancelText}
      </button>
      <button
        type="submit"
        form="modal-form"
        style={{
          padding: '10px 20px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        {submitText}
      </button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="medium"
      footer={footer}
    >
      <form id="modal-form" onSubmit={handleSubmit}>
        {children}
      </form>
    </Modal>
  )
}

// ========== IMAGE MODAL ==========

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  src: string
  alt?: string
}

export function ImageModal({
  isOpen,
  onClose,
  src,
  alt = 'Image'
}: ImageModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="large"
      showCloseButton={true}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '300px'
      }}>
        <img
          src={src}
          alt={alt}
          style={{
            maxWidth: '100%',
            maxHeight: '70vh',
            objectFit: 'contain',
            borderRadius: '8px'
          }}
        />
      </div>
    </Modal>
  )
}