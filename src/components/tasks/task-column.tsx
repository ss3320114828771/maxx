// components/tasks/task-column.tsx - SUPER SIMPLE VERSION
'use client'

import { useState } from 'react'

interface Task {
  id: number
  title: string
  priority: string
}

interface TaskColumnProps {
  title: string
  tasks: Task[]
  color: string
}

export default function TaskColumn({ title, tasks, color }: TaskColumnProps) {
  const [newTask, setNewTask] = useState('')

  return (
    <div style={{
      background: '#f5f5f5',
      borderRadius: '10px',
      padding: '15px',
      width: '300px',
      minHeight: '400px'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '15px',
        paddingBottom: '10px',
        borderBottom: `2px solid ${color}`
      }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <span style={{
          background: color,
          color: 'white',
          padding: '2px 8px',
          borderRadius: '12px',
          fontSize: '12px'
        }}>
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div style={{ minHeight: '300px' }}>
        {tasks.map(task => (
          <div key={task.id} style={{
            background: 'white',
            padding: '10px',
            borderRadius: '6px',
            marginBottom: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {task.title}
          </div>
        ))}
      </div>

      {/* Add Task */}
      <div style={{ marginTop: '15px' }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ddd'
          }}
        />
        <button
          onClick={() => {
            alert(`Task added to ${title}`)
            setNewTask('')
          }}
          style={{
            width: '100%',
            padding: '8px',
            marginTop: '8px',
            background: color,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          + Add Task
        </button>
      </div>
    </div>
  )
}