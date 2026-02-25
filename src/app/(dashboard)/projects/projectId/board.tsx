// app/(dashboard)/projects/[projectId]/board.tsx
'use client'

import { useState } from 'react'

export default function ProjectBoard({ projectId }: { projectId: string }) {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Patient Registration System', status: 'todo', priority: 'High' },
    { id: 2, title: 'Appointment Scheduling', status: 'progress', priority: 'High' },
    { id: 3, title: 'Medical Records Database', status: 'done', priority: 'Medium' },
    { id: 4, title: 'Lab Results Integration', status: 'todo', priority: 'Low' },
    { id: 5, title: 'Doctor Availability Calendar', status: 'progress', priority: 'High' },
    { id: 6, title: 'Patient Portal Development', status: 'todo', priority: 'Medium' },
  ])

  const [newTask, setNewTask] = useState('')
  const [showAddTask, setShowAddTask] = useState(false)

  const handleDragStart = (e: React.DragEvent, taskId: number) => {
    e.dataTransfer.setData('taskId', taskId.toString())
  }

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault()
    const taskId = parseInt(e.dataTransfer.getData('taskId'))
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ))
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const addNewTask = () => {
    if (newTask.trim()) {
      const newTaskObj = {
        id: tasks.length + 1,
        title: newTask,
        status: 'todo',
        priority: 'Medium'
      }
      setTasks([...tasks, newTaskObj])
      setNewTask('')
      setShowAddTask(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'todo': return '#ff6b6b'
      case 'progress': return '#feca57'
      case 'done': return '#4ecdc4'
      default: return '#667eea'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'High': return '#ff6b6b'
      case 'Medium': return '#feca57'
      case 'Low': return '#4ecdc4'
      default: return '#667eea'
    }
  }

  return (
    <div style={{
      padding: '30px',
      background: 'linear-gradient(135deg, #667eea20 0%, #764ba220 100%)',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h1 style={{
            fontSize: '32px',
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Project Board - {projectId}
          </h1>
          <p style={{ color: '#666' }}>Manage your hospital project tasks</p>
        </div>

        <button
          onClick={() => setShowAddTask(!showAddTask)}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)'
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          + Add New Task
        </button>
      </div>

      {/* Add Task Form */}
      {showAddTask && (
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '30px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ marginBottom: '15px' }}>Add New Task</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Enter task title..."
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: '16px',
                minWidth: '250px'
              }}
            />
            <button
              onClick={addNewTask}
              style={{
                padding: '12px 24px',
                background: '#4ecdc4',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              Add Task
            </button>
            <button
              onClick={() => setShowAddTask(false)}
              style={{
                padding: '12px 24px',
                background: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Board Columns */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginTop: '20px'
      }}>
        {/* Todo Column */}
        <div
          onDrop={(e) => handleDrop(e, 'todo')}
          onDragOver={handleDragOver}
          style={{
            background: 'rgba(255,255,255,0.9)',
            borderRadius: '15px',
            padding: '20px',
            minHeight: '500px',
            border: '2px dashed #ff6b6b40'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px'
          }}>
            <h3 style={{ color: '#ff6b6b', fontSize: '20px' }}>To Do</h3>
            <span style={{
              background: '#ff6b6b20',
              color: '#ff6b6b',
              padding: '5px 10px',
              borderRadius: '20px',
              fontSize: '14px'
            }}>
              {tasks.filter(t => t.status === 'todo').length}
            </span>
          </div>

          {tasks.filter(task => task.status === 'todo').map(task => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => handleDragStart(e, task.id)}
              style={{
                background: 'white',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                cursor: 'move',
                borderLeft: `4px solid ${getStatusColor(task.status)}`,
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(5px)'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)'
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold' }}>{task.title}</span>
                <span style={{
                  background: getPriorityColor(task.priority),
                  color: 'white',
                  padding: '3px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {task.priority}
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#999' }}>
                Task #{task.id}
              </div>
            </div>
          ))}
        </div>

        {/* In Progress Column */}
        <div
          onDrop={(e) => handleDrop(e, 'progress')}
          onDragOver={handleDragOver}
          style={{
            background: 'rgba(255,255,255,0.9)',
            borderRadius: '15px',
            padding: '20px',
            minHeight: '500px',
            border: '2px dashed #feca5740'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px'
          }}>
            <h3 style={{ color: '#feca57', fontSize: '20px' }}>In Progress</h3>
            <span style={{
              background: '#feca5720',
              color: '#feca57',
              padding: '5px 10px',
              borderRadius: '20px',
              fontSize: '14px'
            }}>
              {tasks.filter(t => t.status === 'progress').length}
            </span>
          </div>

          {tasks.filter(task => task.status === 'progress').map(task => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => handleDragStart(e, task.id)}
              style={{
                background: 'white',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                cursor: 'move',
                borderLeft: `4px solid ${getStatusColor(task.status)}`,
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(5px)'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)'
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold' }}>{task.title}</span>
                <span style={{
                  background: getPriorityColor(task.priority),
                  color: 'white',
                  padding: '3px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {task.priority}
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#999' }}>
                Task #{task.id}
              </div>
            </div>
          ))}
        </div>

        {/* Done Column */}
        <div
          onDrop={(e) => handleDrop(e, 'done')}
          onDragOver={handleDragOver}
          style={{
            background: 'rgba(255,255,255,0.9)',
            borderRadius: '15px',
            padding: '20px',
            minHeight: '500px',
            border: '2px dashed #4ecdc440'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px'
          }}>
            <h3 style={{ color: '#4ecdc4', fontSize: '20px' }}>Done</h3>
            <span style={{
              background: '#4ecdc420',
              color: '#4ecdc4',
              padding: '5px 10px',
              borderRadius: '20px',
              fontSize: '14px'
            }}>
              {tasks.filter(t => t.status === 'done').length}
            </span>
          </div>

          {tasks.filter(task => task.status === 'done').map(task => (
            <div
              key={task.id}
              style={{
                background: 'white',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                borderLeft: `4px solid ${getStatusColor(task.status)}`,
                opacity: 0.8
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold' }}>{task.title}</span>
                <span style={{
                  background: getPriorityColor(task.priority),
                  color: 'white',
                  padding: '3px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {task.priority}
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#4ecdc4' }}>
                ✓ Completed
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Stats */}
      <div style={{
        marginTop: '30px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px'
      }}>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
            {tasks.length}
          </div>
          <div style={{ color: '#666' }}>Total Tasks</div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff6b6b' }}>
            {tasks.filter(t => t.status === 'todo').length}
          </div>
          <div style={{ color: '#666' }}>To Do</div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#feca57' }}>
            {tasks.filter(t => t.status === 'progress').length}
          </div>
          <div style={{ color: '#666' }}>In Progress</div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4ecdc4' }}>
            {tasks.filter(t => t.status === 'done').length}
          </div>
          <div style={{ color: '#666' }}>Completed</div>
        </div>
      </div>
    </div>
  )
}