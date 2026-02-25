// app/(dashboard)/projects/[projectId]/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import ProjectBoard from './board'
import ProjectSettings from './settings'

export default function ProjectPage({ params }: { params: { projectId: string } }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [project, setProject] = useState({
    id: params.projectId,
    name: `Hospital Project ${params.projectId}`,
    description: 'Complete healthcare management system implementation',
    status: 'active',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    budget: '$150,000',
    team: [
      { name: 'Dr. Sarah Johnson', role: 'Project Lead', avatar: '👩‍⚕️' },
      { name: 'John Smith', role: 'Developer', avatar: '👨‍💻' },
      { name: 'Emily Davis', role: 'Designer', avatar: '👩‍🎨' },
      { name: 'Mike Wilson', role: 'Tester', avatar: '👨‍🔧' }
    ],
    progress: 65
  })

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return '#4ecdc4'
      case 'pending': return '#feca57'
      case 'completed': return '#ff6b6b'
      default: return '#667eea'
    }
  }

  return (
    <div style={{
      padding: '30px',
      background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)',
      minHeight: '100vh'
    }}>
      {/* Navigation Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '30px',
        flexWrap: 'wrap'
      }}>
        <Link 
          href="/projects"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 15px',
            background: 'white',
            borderRadius: '8px',
            color: '#667eea',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: '500',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateX(-3px)'
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateX(0)'
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          <span style={{ fontSize: '18px' }}>←</span>
          <span>Back to Projects</span>
        </Link>

        <h1 style={{
          fontSize: '28px',
          margin: 0,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          {project.name}
        </h1>

        <span style={{
          padding: '5px 15px',
          background: getStatusColor(project.status),
          color: 'white',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: 'bold',
          marginLeft: 'auto'
        }}>
          {project.status.toUpperCase()}
        </span>
      </div>

      {/* Tabs Navigation */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '30px',
        borderBottom: '2px solid #e0e0e0',
        paddingBottom: '10px',
        flexWrap: 'wrap'
      }}>
        {[
          { id: 'overview', label: 'Overview', icon: '📊' },
          { id: 'board', label: 'Board', icon: '📋' },
          { id: 'team', label: 'Team', icon: '👥' },
          { id: 'files', label: 'Files', icon: '📁' },
          { id: 'settings', label: 'Settings', icon: '⚙️' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              background: activeTab === tab.id 
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'white',
              color: activeTab === tab.id ? 'white' : '#666',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== tab.id) {
                e.currentTarget.style.background = '#f5f5f5'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab.id) {
                e.currentTarget.style.background = 'white'
                e.currentTarget.style.transform = 'translateY(0)'
              }
            }}
          >
            <span style={{ fontSize: '20px' }}>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
      }}>
        {activeTab === 'overview' && (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Project Overview</h2>
            
            {/* Project Info Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '30px'
            }}>
              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)',
                borderRadius: '15px'
              }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Start Date</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{project.startDate}</div>
              </div>

              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)',
                borderRadius: '15px'
              }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>End Date</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{project.endDate}</div>
              </div>

              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)',
                borderRadius: '15px'
              }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Budget</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{project.budget}</div>
              </div>

              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)',
                borderRadius: '15px'
              }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Team Size</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{project.team.length} members</div>
              </div>
            </div>

            {/* Project Description */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>Description</h3>
              <p style={{ lineHeight: '1.6', color: '#444' }}>{project.description}</p>
            </div>

            {/* Progress Bar */}
            <div style={{ marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '18px' }}>Overall Progress</h3>
                <span style={{ fontWeight: 'bold', color: '#667eea' }}>{project.progress}%</span>
              </div>
              <div style={{
                width: '100%',
                height: '10px',
                background: '#e0e0e0',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${project.progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #667eea, #764ba2)',
                  borderRadius: '10px',
                  transition: 'width 0.5s'
                }} />
              </div>
            </div>

            {/* Quick Actions */}
            <h3 style={{ fontSize: '18px', marginBottom: '15px' }}>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              {['Add Task', 'Invite Member', 'Generate Report', 'Update Status'].map(action => (
                <button
                  key={action}
                  style={{
                    padding: '12px 24px',
                    background: 'white',
                    color: '#667eea',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#667eea'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'white'
                    e.currentTarget.style.color = '#667eea'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'board' && (
          <ProjectBoard projectId={params.projectId} />
        )}

        {activeTab === 'team' && (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Team Members</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px'
            }}>
              {project.team.map((member, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    padding: '20px',
                    background: '#f8f9fa',
                    borderRadius: '15px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: 'white'
                  }}>
                    {member.avatar}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', marginBottom: '5px' }}>{member.name}</h4>
                    <p style={{ fontSize: '14px', color: '#666' }}>{member.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              style={{
                marginTop: '20px',
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                width: '100%'
              }}
            >
              + Add Team Member
            </button>
          </div>
        )}

        {activeTab === 'files' && (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Project Files</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px'
            }}>
              {[
                { name: 'Requirements.pdf', size: '2.4 MB', type: 'pdf' },
                { name: 'Design_Specs.docx', size: '1.8 MB', type: 'doc' },
                { name: 'Budget.xlsx', size: '956 KB', type: 'excel' },
                { name: 'Presentation.pptx', size: '5.2 MB', type: 'ppt' },
                { name: 'API_Documentation.pdf', size: '3.1 MB', type: 'pdf' },
                { name: 'Timeline.mpp', size: '1.2 MB', type: 'project' }
              ].map((file, index) => (
                <div
                  key={index}
                  style={{
                    padding: '20px',
                    background: '#f8f9fa',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#667eea'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.transform = 'scale(1.02)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f8f9fa'
                    e.currentTarget.style.color = 'inherit'
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '10px', textAlign: 'center' }}>
                    {file.type === 'pdf' && '📄'}
                    {file.type === 'doc' && '📝'}
                    {file.type === 'excel' && '📊'}
                    {file.type === 'ppt' && '📽️'}
                    {file.type === 'project' && '📅'}
                  </div>
                  <div style={{ fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }}>
                    {file.name}
                  </div>
                  <div style={{ fontSize: '12px', textAlign: 'center', opacity: 0.7 }}>
                    {file.size}
                  </div>
                </div>
              ))}
            </div>

            <button
              style={{
                marginTop: '20px',
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                width: '100%'
              }}
            >
              + Upload New File
            </button>
          </div>
        )}

        {activeTab === 'settings' && (
          <ProjectSettings projectId={params.projectId} />
        )}
      </div>

      {/* Activity Timeline */}
      <div style={{
        marginTop: '30px',
        background: 'white',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
      }}>
        <h2 style={{ fontSize: '20px', marginBottom: '20px' }}>Recent Activity</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {[
            { user: 'Sarah', action: 'created task', target: 'Patient Registration', time: '5 minutes ago' },
            { user: 'John', action: 'updated status of', target: 'Database Setup', time: '1 hour ago' },
            { user: 'Emily', action: 'commented on', target: 'UI Design', time: '3 hours ago' },
            { user: 'Mike', action: 'completed', target: 'Testing Phase', time: '1 day ago' }
          ].map((activity, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '10px'
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold'
              }}>
                {activity.user[0]}
              </div>
              <div style={{ flex: 1 }}>
                <p>
                  <strong>{activity.user}</strong> {activity.action}{' '}
                  <strong>{activity.target}</strong>
                </p>
                <p style={{ fontSize: '12px', color: '#999' }}>{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}