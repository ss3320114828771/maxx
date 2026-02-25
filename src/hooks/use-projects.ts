// hooks/use-projects.ts
'use client'

import { useState, useEffect } from 'react'

interface Project {
  id: number
  name: string
  description: string
  status: 'active' | 'pending' | 'completed' | 'on-hold'
  progress: number
  team: string[]
  startDate: string
  endDate?: string
  budget?: number
  priority: 'high' | 'medium' | 'low'
  category: string
  tags?: string[]
  createdAt: string
  updatedAt?: string
}

interface ProjectFilters {
  status?: string
  category?: string
  priority?: string
  search?: string
}

interface ProjectStats {
  total: number
  active: number
  pending: number
  completed: number
  onHold: number
  highPriority: number
}

export default function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<ProjectFilters>({})
  const [stats, setStats] = useState<ProjectStats>({
    total: 0,
    active: 0,
    pending: 0,
    completed: 0,
    onHold: 0,
    highPriority: 0
  })

  // Load projects on mount
  useEffect(() => {
    loadProjects()
  }, [])

  // Apply filters whenever projects or filters change
  useEffect(() => {
    applyFilters()
  }, [projects, filters])

  // Update stats whenever projects change
  useEffect(() => {
    calculateStats()
  }, [projects])

  const loadProjects = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Try to load from localStorage first
      const storedProjects = localStorage.getItem('projects')
      
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects))
      } else {
        // Mock data if no stored projects
        const mockProjects: Project[] = [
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
            category: 'Development',
            tags: ['frontend', 'backend'],
            createdAt: '2024-01-15'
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
            category: 'Mobile',
            tags: ['react-native', 'mobile'],
            createdAt: '2024-02-01'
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
            category: 'Integration',
            tags: ['api', 'database'],
            createdAt: '2024-03-10'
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
            category: 'Finance',
            tags: ['payment', 'security'],
            createdAt: '2023-12-01',
            updatedAt: '2024-05-30'
          },
          {
            id: 5,
            name: 'Telemedicine Platform',
            description: 'Virtual consultation platform',
            status: 'active',
            progress: 60,
            team: ['Dr. Wilson', 'Sophia', 'Daniel'],
            startDate: '2024-02-15',
            endDate: '2024-09-30',
            budget: 250000,
            priority: 'high',
            category: 'Platform',
            tags: ['video', 'real-time'],
            createdAt: '2024-02-15'
          },
          {
            id: 6,
            name: 'Staff Training Portal',
            description: 'Online training for hospital staff',
            status: 'on-hold',
            progress: 15,
            team: ['Emma', 'Oliver'],
            startDate: '2024-04-01',
            endDate: '2024-10-31',
            budget: 80000,
            priority: 'low',
            category: 'Training',
            tags: ['education', 'cms'],
            createdAt: '2024-04-01'
          }
        ]
        setProjects(mockProjects)
        localStorage.setItem('projects', JSON.stringify(mockProjects))
      }
    } catch (err) {
      setError('Failed to load projects')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...projects]

    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(p => p.status === filters.status)
    }

    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category)
    }

    if (filters.priority && filters.priority !== 'all') {
      filtered = filtered.filter(p => p.priority === filters.priority)
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
      )
    }

    setFilteredProjects(filtered)
  }

  const calculateStats = () => {
    setStats({
      total: projects.length,
      active: projects.filter(p => p.status === 'active').length,
      pending: projects.filter(p => p.status === 'pending').length,
      completed: projects.filter(p => p.status === 'completed').length,
      onHold: projects.filter(p => p.status === 'on-hold').length,
      highPriority: projects.filter(p => p.priority === 'high').length
    })
  }

  const getProject = (id: number) => {
    return projects.find(p => p.id === id)
  }

  const addProject = async (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    setIsLoading(true)
    setError(null)

    try {
      const newProject: Project = {
        ...projectData,
        id: Math.max(...projects.map(p => p.id), 0) + 1,
        createdAt: new Date().toISOString().split('T')[0]
      }

      const updatedProjects = [...projects, newProject]
      setProjects(updatedProjects)
      localStorage.setItem('projects', JSON.stringify(updatedProjects))

      return { success: true, project: newProject }
    } catch (err) {
      setError('Failed to add project')
      return { success: false, error: 'Failed to add project' }
    } finally {
      setIsLoading(false)
    }
  }

  const updateProject = async (id: number, updates: Partial<Project>) => {
    setIsLoading(true)
    setError(null)

    try {
      const index = projects.findIndex(p => p.id === id)
      if (index === -1) {
        throw new Error('Project not found')
      }

      const updatedProject = {
        ...projects[index],
        ...updates,
        updatedAt: new Date().toISOString().split('T')[0]
      }

      const updatedProjects = [...projects]
      updatedProjects[index] = updatedProject
      setProjects(updatedProjects)
      localStorage.setItem('projects', JSON.stringify(updatedProjects))

      return { success: true, project: updatedProject }
    } catch (err) {
      setError('Failed to update project')
      return { success: false, error: 'Failed to update project' }
    } finally {
      setIsLoading(false)
    }
  }

  const deleteProject = async (id: number) => {
    setIsLoading(true)
    setError(null)

    try {
      const updatedProjects = projects.filter(p => p.id !== id)
      setProjects(updatedProjects)
      localStorage.setItem('projects', JSON.stringify(updatedProjects))

      return { success: true }
    } catch (err) {
      setError('Failed to delete project')
      return { success: false, error: 'Failed to delete project' }
    } finally {
      setIsLoading(false)
    }
  }

  const updateFilters = (newFilters: ProjectFilters) => {
    setFilters({ ...filters, ...newFilters })
  }

  const clearFilters = () => {
    setFilters({})
  }

  const getProjectsByStatus = (status: string) => {
    return projects.filter(p => p.status === status)
  }

  const getProjectsByPriority = (priority: string) => {
    return projects.filter(p => p.priority === priority)
  }

  const getProjectsByCategory = (category: string) => {
    return projects.filter(p => p.category === category)
  }

  return {
    // State
    projects: filteredProjects,
    allProjects: projects,
    isLoading,
    error,
    filters,
    stats,

    // CRUD Operations
    getProject,
    addProject,
    updateProject,
    deleteProject,

    // Filtering
    updateFilters,
    clearFilters,

    // Helper Methods
    getProjectsByStatus,
    getProjectsByPriority,
    getProjectsByCategory,

    // Refresh
    refresh: loadProjects
  }
}