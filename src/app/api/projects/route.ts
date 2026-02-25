// app/api/projects/route.ts
import { NextResponse } from 'next/server'

// Mock projects database
let projects = [
  {
    id: 1,
    name: 'Patient Registration System',
    description: 'Digital registration system for new patients',
    status: 'active',
    progress: 75,
    team: ['Dr. Sarah', 'John', 'Emily'],
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    budget: 150000,
    priority: 'high',
    category: 'Development'
  },
  {
    id: 2,
    name: 'Appointment Scheduling App',
    description: 'Mobile app for patient appointments',
    status: 'active',
    progress: 45,
    team: ['Mike', 'Anna', 'Robert'],
    startDate: '2024-02-01',
    endDate: '2024-07-15',
    budget: 120000,
    priority: 'high',
    category: 'Mobile'
  },
  {
    id: 3,
    name: 'EMR Integration',
    description: 'Electronic Medical Records integration',
    status: 'pending',
    progress: 20,
    team: ['David', 'Lisa', 'Tom'],
    startDate: '2024-03-10',
    endDate: '2024-08-01',
    budget: 200000,
    priority: 'medium',
    category: 'Integration'
  },
  {
    id: 4,
    name: 'Billing System Upgrade',
    description: 'Modernize hospital billing system',
    status: 'completed',
    progress: 100,
    team: ['Alex', 'Maria', 'James'],
    startDate: '2023-12-01',
    endDate: '2024-05-30',
    budget: 180000,
    priority: 'medium',
    category: 'Finance'
  }
]

// GET /api/projects - Get all projects
export async function GET(request: Request) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const category = searchParams.get('category')
    const search = searchParams.get('search')

    let filteredProjects = [...projects]

    // Filter by status
    if (status && status !== 'all') {
      filteredProjects = filteredProjects.filter(p => p.status === status)
    }

    // Filter by category
    if (category && category !== 'all') {
      filteredProjects = filteredProjects.filter(p => p.category === category)
    }

    // Search by name or description
    if (search) {
      filteredProjects = filteredProjects.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    return NextResponse.json({
      success: true,
      projects: filteredProjects,
      total: filteredProjects.length
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create new project
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, description, category, priority, budget, startDate, endDate } = body

    // Validate required fields
    if (!name) {
      return NextResponse.json(
        { error: 'Project name is required' },
        { status: 400 }
      )
    }

    // Create new project
    const newProject = {
      id: projects.length + 1,
      name,
      description: description || '',
      status: 'pending',
      progress: 0,
      team: [],
      startDate: startDate || new Date().toISOString().split('T')[0],
      endDate: endDate || '',
      budget: budget || 0,
      priority: priority || 'medium',
      category: category || 'General',
      createdAt: new Date().toISOString()
    }

    // Add to "database"
    projects.push(newProject)

    return NextResponse.json({
      success: true,
      message: 'Project created successfully',
      project: newProject
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    )
  }
}

// PUT /api/projects - Update project
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }

    // Find project index
    const index = projects.findIndex(p => p.id === id)
    
    if (index === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    // Update project
    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      message: 'Project updated successfully',
      project: projects[index]
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    )
  }
}

// DELETE /api/projects - Delete project
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      )
    }

    const projectId = parseInt(id)
    const index = projects.findIndex(p => p.id === projectId)

    if (index === -1) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    // Remove project
    const deletedProject = projects[index]
    projects = projects.filter(p => p.id !== projectId)

    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully',
      project: deletedProject
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    )
  }
}