// app/(dashboard)/projects/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid') // grid or list
  const [showCreateModal, setShowCreateModal] = useState(false)

  // Sample projects data
  const [projects, setProjects] = useState([
    {
      id: 'PRJ-001',
      name: 'Patient Registration System',
      description: 'Digital registration system for new patients',
      status: 'active',
      progress: 75,
      team: ['👩‍⚕️', '👨‍💻', '👩‍🎨'],
      dueDate: '2024-06-30',
      priority: 'high',
      category: 'Development'
    },
    {
      id: 'PRJ-002',
      name: 'Appointment Scheduling App',
      description: 'Mobile app for patient appointments',
      status: 'active',
      progress: 45,
      team: ['👨‍💻', '👩‍🎨', '👨‍🔧'],
      dueDate: '2024-07-15',
      priority: 'high',
      category: 'Mobile'
    },
    {
      id: 'PRJ-003',
      name: 'EMR Integration',
      description: 'Electronic Medical Records integration',
      status: 'pending',
      progress: 20,
      team: ['👩‍💻', '👨‍⚕️', '👩‍🔧'],
      dueDate: '2024-08-01',
      priority: 'medium',
      category: 'Integration'
    },
    {
      id: 'PRJ-004',
      name: 'Billing System Upgrade',
      description: 'Modernize hospital billing system',
      status: 'completed',
      progress: 100,
      team: ['👨‍💼', '👩‍💻', '👨‍⚖️'],
      dueDate: '2024-05-30',
      priority: 'medium',
      category: 'Finance'
    },
    {
      id: 'PRJ-005',
      name: 'Telemedicine Platform',
      description: 'Virtual consultation platform',
      status: 'active',
      progress: 60,
      team: ['👩‍⚕️', '👨‍💻', '👩‍🎨', '👨‍🔧'],
      dueDate: '2024-07-30',
      priority: 'high',
      category: 'Platform'
    },
    {
      id: 'PRJ-006',
      name: 'Staff Training Portal',
      description: 'Online training for hospital staff',
      status: 'pending',
      progress: 10,
      team: ['👩‍🏫', '👨‍💻', '👩‍🎨'],
      dueDate: '2024-09-15',
      priority: 'low',
      category: 'Training'
    }
  ])

  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    category: 'Development',
    priority: 'medium'
  })

  // Filter projects based on search and filter
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || project.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return '#4ecdc4'
      case 'pending': return '#feca57'
      case 'completed': return '#ff6b6b'
      default: return '#667eea'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return '#ff6b6b'
      case 'medium': return '#feca57'
      case 'low': return '#4ecdc4'
      default: return '#667eea'
    }
  }

  const handleCreateProject = () => {
    if (newProject.name.trim()) {
      const project = {
        id: `PRJ-${String(projects.length + 1).padStart(3, '0')}`,
        name: newProject.name,
        description: newProject.description || 'New project',
        status: 'pending',
        progress: 0,
        team: ['👤'],
        dueDate: new Date().toISOString().split('T')[0],
        priority: newProject.priority,
        category: newProject.category
      }
      setProjects([project, ...projects])
      setNewProject({ name: '', description: '', category: 'Development', priority: 'medium' })
      setShowCreateModal(false)
      alert('Project created successfully!')
    }
  }

  return (
    <div style={{ padding: '30px' }}>
      {/* Header Section */}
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
            fontSize: '36px',
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Projects
          </h1>
          <p style={{ color: '#666' }}>Manage and track all hospital projects</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          style={{
            padding: '15px 30px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)'
          }}
        >
          <span style={{ fontSize: '24px' }}>+</span>
          New Project
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {[
          { label: 'Total Projects', value: projects.length, icon: '📊', color: '#667eea' },
          { label: 'Active', value: projects.filter(p => p.status === 'active').length, icon: '⚡', color: '#4ecdc4' },
          { label: 'Pending', value: projects.filter(p => p.status === 'pending').length, icon: '⏳', color: '#feca57' },
          { label: 'Completed', value: projects.filter(p => p.status === 'completed').length, icon: '✅', color: '#ff6b6b' }
        ].map((stat, index) => (
          <div
            key={index}
            style={{
              background: 'white',
              padding: '20px',
              borderRadius: '15px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)'
            }}
          >
            <div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>{stat.label}</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
            </div>
            <div style={{ fontSize: '40px', opacity: 0.5 }}>{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Search and Filter Bar */}
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '15px',
        marginBottom: '30px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
          <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 45px',
              borderRadius: '10px',
              border: '1px solid #e0e0e0',
              fontSize: '16px',
              outline: 'none',
              transition: 'all 0.3s'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#667eea'
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)'
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#e0e0e0'
              e.currentTarget.style.boxShadow = 'none'
            }}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: '12px 30px',
            borderRadius: '10px',
            border: '1px solid #e0e0e0',
            fontSize: '16px',
            background: 'white',
            cursor: 'pointer',
            outline: 'none'
          }}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setViewMode('grid')}
            style={{
              padding: '12px',
              borderRadius: '10px',
              border: viewMode === 'grid' ? '2px solid #667eea' : '1px solid #e0e0e0',
              background: viewMode === 'grid' ? 'rgba(102, 126, 234, 0.1)' : 'white',
              cursor: 'pointer',
              fontSize: '20px'
            }}
          >
            🔲
          </button>
          <button
            onClick={() => setViewMode('list')}
            style={{
              padding: '12px',
              borderRadius: '10px',
              border: viewMode === 'list' ? '2px solid #667eea' : '1px solid #e0e0e0',
              background: viewMode === 'list' ? 'rgba(102, 126, 234, 0.1)' : 'white',
              cursor: 'pointer',
              fontSize: '20px'
            }}
          >
            📋
          </button>
        </div>
      </div>

      {/* Projects Grid/List View */}
      {filteredProjects.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px',
          background: 'white',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <div style={{ fontSize: '60px', marginBottom: '20px' }}>🔍</div>
          <h3 style={{ fontSize: '24px', marginBottom: '10px', color: '#666' }}>No projects found</h3>
          <p style={{ color: '#999', marginBottom: '20px' }}>Try adjusting your search or filter</p>
          <button
            onClick={() => {
              setSearchTerm('')
              setFilter('all')
            }}
            style={{
              padding: '12px 30px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '25px'
        }}>
          {filteredProjects.map(project => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '25px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)'
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)'
                }}
              >
                {/* Status Bar */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: getStatusColor(project.status)
                }} />

                {/* Header */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  marginBottom: '15px'
                }}>
                  <div>
                    <span style={{
                      fontSize: '14px',
                      color: '#999',
                      display: 'block',
                      marginBottom: '5px'
                    }}>
                      {project.id}
                    </span>
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: '#333',
                      margin: 0
                    }}>
                      {project.name}
                    </h3>
                  </div>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: getPriorityColor(project.priority) + '20',
                    color: getPriorityColor(project.priority)
                  }}>
                    {project.priority}
                  </span>
                </div>

                {/* Description */}
                <p style={{
                  color: '#666',
                  fontSize: '14px',
                  lineHeight: '1.6',
                  marginBottom: '20px',
                  flex: 1
                }}>
                  {project.description}
                </p>

                {/* Progress Bar */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                    fontSize: '14px'
                  }}>
                    <span style={{ color: '#666' }}>Progress</span>
                    <span style={{ fontWeight: 'bold', color: '#667eea' }}>{project.progress}%</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: '#e0e0e0',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${project.progress}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #667eea, #764ba2)',
                      borderRadius: '4px',
                      transition: 'width 0.5s'
                    }} />
                  </div>
                </div>

                {/* Footer */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '1px solid #f0f0f0',
                  paddingTop: '15px'
                }}>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {project.team.map((member, index) => (
                      <span key={index} style={{ fontSize: '20px' }}>{member}</span>
                    ))}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '14px',
                    color: '#999'
                  }}>
                    <span>📅</span>
                    <span>{new Date(project.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Category Badge */}
                <span style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  padding: '4px 12px',
                  background: '#f0f0f0',
                  borderRadius: '20px',
                  fontSize: '12px',
                  color: '#666'
                }}>
                  {project.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        // List View
        <div style={{
          background: 'white',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '100px 2fr 1fr 1fr 100px',
            padding: '15px 20px',
            background: '#f8f9fa',
            fontWeight: 'bold',
            color: '#666',
            borderBottom: '2px solid #e0e0e0'
          }}>
            <div>ID</div>
            <div>Project Name</div>
            <div>Status</div>
            <div>Due Date</div>
            <div>Progress</div>
          </div>

          {filteredProjects.map(project => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 2fr 1fr 1fr 100px',
                  padding: '15px 20px',
                  borderBottom: '1px solid #f0f0f0',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f8f9fa'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white'
                }}
              >
                <div style={{ color: '#999', fontSize: '14px' }}>{project.id}</div>
                <div>
                  <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
                    {project.name}
                  </div>
                  <div style={{ fontSize: '13px', color: '#999' }}>{project.category}</div>
                </div>
                <div>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: getStatusColor(project.status) + '20',
                    color: getStatusColor(project.status)
                  }}>
                    {project.status}
                  </span>
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  {new Date(project.dueDate).toLocaleDateString()}
                </div>
                <div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: `conic-gradient(#667eea ${project.progress * 3.6}deg, #f0f0f0 0deg)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: '#667eea'
                  }}>
                    {project.progress}%
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
      {showCreateModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            background: 'white',
            padding: '40px',
            borderRadius: '25px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{
              fontSize: '28px',
              marginBottom: '10px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Create New Project
            </h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>Fill in the details to create a new project</p>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Project Name *
              </label>
              <input
                type="text"
                value={newProject.name}
                onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                placeholder="e.g., Patient Portal Development"
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '10px',
                  border: '1px solid #e0e0e0',
                  fontSize: '16px',
                  transition: 'all 0.3s'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
                autoFocus
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Description
              </label>
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                placeholder="Describe the project..."
                rows={4}
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '10px',
                  border: '1px solid #e0e0e0',
                  fontSize: '16px',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '30px'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                  Category
                </label>
                <select
                  value={newProject.category}
                  onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '1px solid #e0e0e0',
                    fontSize: '16px',
                    background: 'white'
                  }}
                >
                  <option>Development</option>
                  <option>Mobile</option>
                  <option>Integration</option>
                  <option>Finance</option>
                  <option>Platform</option>
                  <option>Training</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                  Priority
                </label>
                <select
                  value={newProject.priority}
                  onChange={(e) => setNewProject({...newProject, priority: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '1px solid #e0e0e0',
                    fontSize: '16px',
                    background: 'white'
                  }}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleCreateProject}
                disabled={!newProject.name.trim()}
                style={{
                  flex: 2,
                  padding: '15px',
                  background: !newProject.name.trim() ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: !newProject.name.trim() ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                Create Project
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                style={{
                  flex: 1,
                  padding: '15px',
                  background: '#f0f0f0',
                  color: '#666',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}