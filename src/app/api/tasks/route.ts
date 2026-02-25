// app/api/tasks/route.ts
import { NextResponse } from 'next/server'

// Mock tasks database
let tasks = [
  {
    id: 1,
    projectId: 1,
    title: 'Design patient registration form',
    description: 'Create UI/UX design for patient registration',
    status: 'completed',
    priority: 'high',
    assignee: 'John Doe',
    dueDate: '2024-03-15',
    createdAt: '2024-03-01',
    comments: 5,
    attachments: 2
  },
  {
    id: 2,
    projectId: 1,
    title: 'Implement database schema',
    description: 'Create tables for patient records',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Jane Smith',
    dueDate: '2024-03-20',
    createdAt: '2024-03-05',
    comments: 3,
    attachments: 1
  },
  {
    id: 3,
    projectId: 1,
    title: 'Test registration flow',
    description: 'Perform unit testing',
    status: 'pending',
    priority: 'medium',
    assignee: 'Bob Wilson',
    dueDate: '2024-03-25',
    createdAt: '2024-03-10',
    comments: 1,
    attachments: 0
  },
  {
    id: 4,
    projectId: 2,
    title: 'Create appointment calendar',
    description: 'Build calendar component',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Alice Brown',
    dueDate: '2024-03-18',
    createdAt: '2024-03-02',
    comments: 4,
    attachments: 3
  },
  {
    id: 5,
    projectId: 2,
    title: 'Send reminders',
    description: 'Implement notification system',
    status: 'pending',
    priority: 'low',
    assignee: 'Charlie Davis',
    dueDate: '2024-03-30',
    createdAt: '2024-03-08',
    comments: 0,
    attachments: 0
  }
]

// GET /api/tasks - Get all tasks with filters
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    const assignee = searchParams.get('assignee')
    const search = searchParams.get('search')

    let filteredTasks = [...tasks]

    // Filter by project
    if (projectId) {
      filteredTasks = filteredTasks.filter(t => t.projectId === parseInt(projectId))
    }

    // Filter by status
    if (status && status !== 'all') {
      filteredTasks = filteredTasks.filter(t => t.status === status)
    }

    // Filter by priority
    if (priority && priority !== 'all') {
      filteredTasks = filteredTasks.filter(t => t.priority === priority)
    }

    // Filter by assignee
    if (assignee) {
      filteredTasks = filteredTasks.filter(t => 
        t.assignee.toLowerCase().includes(assignee.toLowerCase())
      )
    }

    // Search in title and description
    if (search) {
      filteredTasks = filteredTasks.filter(t => 
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Get stats
    const stats = {
      total: filteredTasks.length,
      completed: filteredTasks.filter(t => t.status === 'completed').length,
      inProgress: filteredTasks.filter(t => t.status === 'in-progress').length,
      pending: filteredTasks.filter(t => t.status === 'pending').length,
      highPriority: filteredTasks.filter(t => t.priority === 'high').length
    }

    return NextResponse.json({
      success: true,
      tasks: filteredTasks,
      stats
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch tasks' },
      { status: 500 }
    )
  }
}

// POST /api/tasks - Create new task
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { projectId, title, description, priority, assignee, dueDate } = body

    // Validate required fields
    if (!title) {
      return NextResponse.json(
        { error: 'Task title is required' },
        { status: 400 }
      )
    }

    if (!projectId) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }

    // Create new task
    const newTask = {
      id: tasks.length + 1,
      projectId: parseInt(projectId),
      title,
      description: description || '',
      status: 'pending',
      priority: priority || 'medium',
      assignee: assignee || 'Unassigned',
      dueDate: dueDate || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString().split('T')[0],
      comments: 0,
      attachments: 0
    }

    tasks.push(newTask)

    return NextResponse.json({
      success: true,
      message: 'Task created successfully',
      task: newTask
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    )
  }
}

// PUT /api/tasks - Update task
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      )
    }

    const index = tasks.findIndex(t => t.id === id)
    
    if (index === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      )
    }

    // Update task
    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      message: 'Task updated successfully',
      task: tasks[index]
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update task' },
      { status: 500 }
    )
  }
}

// DELETE /api/tasks - Delete task
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      )
    }

    const taskId = parseInt(id)
    const index = tasks.findIndex(t => t.id === taskId)

    if (index === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      )
    }

    // Remove task
    const deletedTask = tasks[index]
    tasks = tasks.filter(t => t.id !== taskId)

    return NextResponse.json({
      success: true,
      message: 'Task deleted successfully',
      task: deletedTask
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete task' },
      { status: 500 }
    )
  }
}

// PATCH /api/tasks - Update task status (for drag & drop)
export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { id, status } = body

    if (!id || !status) {
      return NextResponse.json(
        { error: 'Task ID and status are required' },
        { status: 400 }
      )
    }

    const index = tasks.findIndex(t => t.id === id)
    
    if (index === -1) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      )
    }

    // Update only status
    tasks[index].status = status

    return NextResponse.json({
      success: true,
      message: 'Task status updated',
      task: tasks[index]
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update task status' },
      { status: 500 }
    )
  }
}