// components/tasks/task-card.tsx
'use client'

import { useState } from 'react'

interface TaskCardProps {
  id: number
  title: string
  description?: string
  status: 'todo' | 'in-progress' | 'review' | 'done'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assignee?: string
  dueDate?: string
  tags?: string[]
  comments?: number
  attachments?: number
  onStatusChange?: (id: number, newStatus: string) => void
  onDelete?: (id: number) => void
  onEdit?: (id: number) => void
}

export default function TaskCard({
  id,
  title,
  description,
  status,
  priority,
  assignee = 'Unassigned',
  dueDate,
  tags = [],
  comments = 0,
  attachments = 0,
  onStatusChange,
  onDelete,
  onEdit
}: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'urgent': return '#ff6b6b'
      case 'high': return '#feca57'
      case 'medium': return '#4ecdc4'
      case 'low': return '#667eea'
      default: return '#999'
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'todo': return '#ff6b6b'
      case 'in-progress': return '#feca57'
      case 'review': return '#667eea'
      case 'done': return '#4ecdc4'
      default: return '#999'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'todo': return '📝'
      case 'in-progress': return '⚡'
      case 'review': return '👀'
      case 'done': return '✅'
      default: return '📌'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'urgent': return '🔥'
      case 'high': return '⬆️'
      case 'medium': return '➡️'
      case 'low': return '⬇️'
      default: return '•'
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'No due date'
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    if (date.toDateString() === today.toDateString()) return 'Today'
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const isOverdue = (dateString?: string) => {
    if (!dateString) return false
    const date = new Date(dateString)
    const today = new Date()
    return date < today && status !== 'done'
  }

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        boxShadow: isHovered 
          ? '0 10px 25px rgba(0,0,0,0.1)' 
          : '0 2px 8px rgba(0,0,0,0.05)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        border: '1px solid',
        borderColor: isHovered ? getPriorityColor(priority) : '#f0f0f0',
        position: 'relative',
        marginBottom: '10px'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        setShowMenu(false)
      }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Priority Indicator Line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '4px',
        height: '100%',
        background: getPriorityColor(priority),
        borderRadius: '12px 0 0 12px'
      }} />

      {/* Menu Button */}
      <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
        <button
          onClick={(e) => {
            e.stopPropagation()
            setShowMenu(!showMenu)
          }}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '16px',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: '4px',
            color: '#999',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f5f5f5'
            e.currentTarget.style.color = '#333'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = '#999'
          }}
        >
          ⋮
        </button>

        {/* Dropdown Menu */}
        {showMenu && (
          <div style={{
            position: 'absolute',
            top: '30px',
            right: '0',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.15)',
            padding: '5px',
            zIndex: 1000,
            minWidth: '120px'
          }}>
            {['Edit', 'Copy', 'Move', 'Delete'].map((action) => (
              <button
                key={action}
                onClick={(e) => {
                  e.stopPropagation()
                  setShowMenu(false)
                  if (action === 'Edit' && onEdit) onEdit(id)
                  if (action === 'Delete' && onDelete) onDelete(id)
                  if (action === 'Move' && onStatusChange) onStatusChange(id, 'in-progress')
                  if (action === 'Copy') alert('Copy task')
                }}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  color: action === 'Delete' ? '#ff6b6b' : '#333',
                  fontSize: '13px',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f5f5f5'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {action}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Task Content */}
      <div style={{ marginLeft: '12px' }}>
        {/* Header: Status and Priority */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
          flexWrap: 'wrap'
        }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 8px',
            background: getStatusColor(status) + '20',
            color: getStatusColor(status),
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: 'bold'
          }}>
            <span>{getStatusIcon(status)}</span>
            <span style={{ textTransform: 'capitalize' }}>{status}</span>
          </span>

          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 8px',
            background: getPriorityColor(priority) + '20',
            color: getPriorityColor(priority),
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: 'bold'
          }}>
            <span>{getPriorityIcon(priority)}</span>
            <span style={{ textTransform: 'capitalize' }}>{priority}</span>
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: '16px',
          fontWeight: '600',
          marginBottom: '6px',
          color: '#333',
          lineHeight: '1.4'
        }}>
          {title}
        </h3>

        {/* Description (shown when expanded) */}
        {isExpanded && description && (
          <p style={{
            fontSize: '14px',
            color: '#666',
            marginBottom: '12px',
            lineHeight: '1.6'
          }}>
            {description}
          </p>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            marginBottom: '12px'
          }}>
            {tags.map((tag, index) => (
              <span
                key={index}
                style={{
                  padding: '2px 8px',
                  background: '#f0f0f0',
                  color: '#666',
                  borderRadius: '12px',
                  fontSize: '11px'
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '12px',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          {/* Assignee */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              {assignee.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <span style={{
              fontSize: '12px',
              color: '#666'
            }}>
              {assignee}
            </span>
          </div>

          {/* Due Date */}
          {dueDate && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: isOverdue(dueDate) ? '#ff6b6b' : '#999',
              fontSize: '12px'
            }}>
              <span>📅</span>
              <span style={{
                fontWeight: isOverdue(dueDate) ? 'bold' : 'normal'
              }}>
                {formatDate(dueDate)}
                {isOverdue(dueDate) && ' ⚠️'}
              </span>
            </div>
          )}

          {/* Stats */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginLeft: 'auto'
          }}>
            {comments > 0 && (
              <span style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                fontSize: '11px',
                color: '#999'
              }}>
                <span>💬</span>
                <span>{comments}</span>
              </span>
            )}
            {attachments > 0 && (
              <span style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                fontSize: '11px',
                color: '#999'
              }}>
                <span>📎</span>
                <span>{attachments}</span>
              </span>
            )}
          </div>
        </div>

        {/* Quick Actions (shown on hover) */}
        {isHovered && onStatusChange && (
          <div style={{
            display: 'flex',
            gap: '5px',
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px solid #f0f0f0'
          }}>
            {['todo', 'in-progress', 'review', 'done'].map((s) => (
              s !== status && (
                <button
                  key={s}
                  onClick={(e) => {
                    e.stopPropagation()
                    onStatusChange(id, s)
                  }}
                  style={{
                    flex: 1,
                    padding: '6px',
                    border: 'none',
                    borderRadius: '6px',
                    background: getStatusColor(s) + '20',
                    color: getStatusColor(s),
                    fontSize: '11px',
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = getStatusColor(s)
                    e.currentTarget.style.color = 'white'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = getStatusColor(s) + '20'
                    e.currentTarget.style.color = getStatusColor(s)
                  }}
                >
                  {s}
                </button>
              )
            ))}
          </div>
        )}
      </div>
    </div>
  )
}