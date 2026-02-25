// app/(dashboard)/projects/[projectId]/settings.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProjectSettings({ projectId }: { projectId: string }) {
  const [activeTab, setActiveTab] = useState('general')
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Form States
  const [projectName, setProjectName] = useState(`Hospital Project ${projectId}`)
  const [projectDescription, setProjectDescription] = useState('Complete healthcare management system implementation')
  const [projectStatus, setProjectStatus] = useState('active')
  const [projectBudget, setProjectBudget] = useState('150000')
  const [startDate, setStartDate] = useState('2024-01-15')
  const [endDate, setEndDate] = useState('2024-06-30')
  const [visibility, setVisibility] = useState('private')
  const [notifications, setNotifications] = useState(true)
  const [autoSave, setAutoSave] = useState(false)
  const [twoFactor, setTwoFactor] = useState(true)

  const handleSave = () => {
    setIsSaving(true)
    // Simulate save
    setTimeout(() => {
      setIsSaving(false)
      alert('Settings saved successfully!')
    }, 1500)
  }

  const handleDeleteProject = () => {
    alert('Project deleted! (Demo)')
    setShowDeleteModal(false)
    // In real app: redirect to projects list
  }

  return (
    <div>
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
          <h2 style={{
            fontSize: '28px',
            marginBottom: '5px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Project Settings
          </h2>
          <p style={{ color: '#666' }}>Configure and manage your project settings</p>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={handleSave}
            disabled={isSaving}
            style={{
              padding: '12px 30px',
              background: isSaving ? '#ccc' : 'linear-gradient(135deg, #4ecdc4 0%, #45b7d1 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: isSaving ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              opacity: isSaving ? 0.7 : 1
            }}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Settings Tabs */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '30px',
        borderBottom: '2px solid #e0e0e0',
        paddingBottom: '10px',
        flexWrap: 'wrap'
      }}>
        {[
          { id: 'general', label: 'General', icon: '⚙️' },
          { id: 'team', label: 'Team', icon: '👥' },
          { id: 'integrations', label: 'Integrations', icon: '🔌' },
          { id: 'notifications', label: 'Notifications', icon: '🔔' },
          { id: 'security', label: 'Security', icon: '🔒' }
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
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab.id) {
                e.currentTarget.style.background = 'white'
              }
            }}
          >
            <span style={{ fontSize: '20px' }}>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Settings Content */}
      <div style={{
        background: '#f8f9fa',
        borderRadius: '15px',
        padding: '30px'
      }}>
        {/* General Settings */}
        {activeTab === 'general' && (
          <div>
            <h3 style={{ fontSize: '20px', marginBottom: '25px' }}>General Settings</h3>
            
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Project Name
              </label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              />
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Description
              </label>
              <textarea
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                rows={4}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              marginBottom: '25px'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Status
                </label>
                <select
                  value={projectStatus}
                  onChange={(e) => setProjectStatus(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                  }}
                >
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="onhold">On Hold</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Budget ($)
                </label>
                <input
                  type="number"
                  value={projectBudget}
                  onChange={(e) => setProjectBudget(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                  }}
                />
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              marginBottom: '25px'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Visibility
              </label>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {['public', 'private', 'team'].map(option => (
                  <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input
                      type="radio"
                      name="visibility"
                      value={option}
                      checked={visibility === option}
                      onChange={(e) => setVisibility(e.target.value)}
                    />
                    <span style={{ textTransform: 'capitalize' }}>{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Team Settings */}
        {activeTab === 'team' && (
          <div>
            <h3 style={{ fontSize: '20px', marginBottom: '25px' }}>Team Management</h3>
            
            <div style={{ marginBottom: '30px' }}>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input
                  type="email"
                  placeholder="Enter email to invite"
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                  }}
                />
                <select style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}>
                  <option>Admin</option>
                  <option>Editor</option>
                  <option>Viewer</option>
                </select>
                <button style={{
                  padding: '12px 24px',
                  background: '#4ecdc4',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}>
                  Invite
                </button>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ marginBottom: '15px' }}>Current Team (4 members)</h4>
                {[
                  { name: 'Dr. Sarah Johnson', role: 'Admin', email: 'sarah@hospital.com' },
                  { name: 'John Smith', role: 'Editor', email: 'john@hospital.com' },
                  { name: 'Emily Davis', role: 'Viewer', email: 'emily@hospital.com' },
                  { name: 'Mike Wilson', role: 'Editor', email: 'mike@hospital.com' }
                ].map((member, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '15px',
                      background: 'white',
                      borderRadius: '8px',
                      marginBottom: '10px'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{member.name}</div>
                      <div style={{ fontSize: '14px', color: '#666' }}>{member.email}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <select
                        value={member.role}
                        style={{
                          padding: '8px',
                          borderRadius: '5px',
                          border: '1px solid #ddd'
                        }}
                      >
                        <option>Admin</option>
                        <option>Editor</option>
                        <option>Viewer</option>
                      </select>
                      <button style={{
                        padding: '8px 15px',
                        background: '#ff6b6b',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Integrations Settings */}
        {activeTab === 'integrations' && (
          <div>
            <h3 style={{ fontSize: '20px', marginBottom: '25px' }}>Integrations</h3>
            
            <div style={{ display: 'grid', gap: '15px' }}>
              {[
                { name: 'GitHub', icon: '🐙', connected: true },
                { name: 'Slack', icon: '💬', connected: false },
                { name: 'Jira', icon: '📊', connected: true },
                { name: 'Google Drive', icon: '📁', connected: false },
                { name: 'Trello', icon: '📋', connected: false },
                { name: 'Dropbox', icon: '📦', connected: true }
              ].map((integration, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '20px',
                    background: 'white',
                    borderRadius: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <span style={{ fontSize: '24px' }}>{integration.icon}</span>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{integration.name}</div>
                      <div style={{ fontSize: '14px', color: integration.connected ? '#4ecdc4' : '#999' }}>
                        {integration.connected ? 'Connected' : 'Not Connected'}
                      </div>
                    </div>
                  </div>
                  <button
                    style={{
                      padding: '8px 20px',
                      background: integration.connected ? '#ff6b6b' : '#4ecdc4',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    {integration.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications Settings */}
        {activeTab === 'notifications' && (
          <div>
            <h3 style={{ fontSize: '20px', marginBottom: '25px' }}>Notification Preferences</h3>
            
            <div style={{ display: 'grid', gap: '20px' }}>
              {[
                { label: 'Email Notifications', desc: 'Receive updates via email', state: notifications, setter: setNotifications },
                { label: 'Auto-save', desc: 'Automatically save changes', state: autoSave, setter: setAutoSave },
                { label: 'Task Assignments', desc: 'Get notified when assigned to tasks', state: true, setter: () => {} },
                { label: 'Comments', desc: 'Notifications for new comments', state: false, setter: () => {} },
                { label: 'Project Updates', desc: 'Status changes and milestones', state: true, setter: () => {} },
                { label: 'Daily Digest', desc: 'Receive daily summary', state: false, setter: () => {} }
              ].map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px',
                    background: 'white',
                    borderRadius: '8px'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{item.label}</div>
                    <div style={{ fontSize: '14px', color: '#666' }}>{item.desc}</div>
                  </div>
                  <label style={{ position: 'relative', display: 'inline-block', width: '60px', height: '34px' }}>
                    <input
                      type="checkbox"
                      checked={item.state}
                      onChange={(e) => item.setter(e.target.checked)}
                      style={{ opacity: 0, width: 0, height: 0 }}
                    />
                    <span
                      onClick={() => item.setter(!item.state)}
                      style={{
                        position: 'absolute',
                        cursor: 'pointer',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: item.state ? '#4ecdc4' : '#ccc',
                        borderRadius: '34px',
                        transition: '0.3s'
                      }}
                    >
                      <span style={{
                        position: 'absolute',
                        content: '""',
                        height: '26px',
                        width: '26px',
                        left: item.state ? '30px' : '4px',
                        bottom: '4px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        transition: '0.3s'
                      }} />
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security Settings */}
        {activeTab === 'security' && (
          <div>
            <h3 style={{ fontSize: '20px', marginBottom: '25px' }}>Security Settings</h3>
            
            <div style={{ marginBottom: '30px' }}>
              <h4 style={{ marginBottom: '15px' }}>Authentication</h4>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px',
                background: 'white',
                borderRadius: '10px',
                marginBottom: '15px'
              }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Two-Factor Authentication</div>
                  <div style={{ fontSize: '14px', color: '#666' }}>Add an extra layer of security</div>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '60px', height: '34px' }}>
                  <input
                    type="checkbox"
                    checked={twoFactor}
                    onChange={(e) => setTwoFactor(e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span
                    onClick={() => setTwoFactor(!twoFactor)}
                    style={{
                      position: 'absolute',
                      cursor: 'pointer',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: twoFactor ? '#4ecdc4' : '#ccc',
                      borderRadius: '34px',
                      transition: '0.3s'
                    }}
                  >
                    <span style={{
                      position: 'absolute',
                      content: '""',
                      height: '26px',
                      width: '26px',
                      left: twoFactor ? '30px' : '4px',
                      bottom: '4px',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      transition: '0.3s'
                    }} />
                  </span>
                </label>
              </div>

              <div style={{
                padding: '20px',
                background: 'white',
                borderRadius: '10px'
              }}>
                <div style={{ fontWeight: 'bold', marginBottom: '15px' }}>Change Password</div>
                <div style={{ display: 'grid', gap: '15px' }}>
                  <input
                    type="password"
                    placeholder="Current Password"
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ddd',
                      fontSize: '16px'
                    }}
                  />
                  <input
                    type="password"
                    placeholder="New Password"
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ddd',
                      fontSize: '16px'
                    }}
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ddd',
                      fontSize: '16px'
                    }}
                  />
                  <button style={{
                    padding: '12px',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}>
                    Update Password
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div style={{
        marginTop: '30px',
        background: '#fff5f5',
        borderRadius: '15px',
        padding: '30px',
        border: '2px solid #ff6b6b'
      }}>
        <h3 style={{
          fontSize: '20px',
          marginBottom: '15px',
          color: '#ff6b6b'
        }}>
          ⚠️ Danger Zone
        </h3>
        
        <p style={{ marginBottom: '20px', color: '#666' }}>
          Once you delete a project, there is no going back. Please be certain.
        </p>

        <button
          onClick={() => setShowDeleteModal(true)}
          style={{
            padding: '15px 30px',
            background: '#ff6b6b',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)'
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(255,107,107,0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Delete Project
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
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
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '40px',
            borderRadius: '20px',
            maxWidth: '400px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '50px', marginBottom: '20px' }}>⚠️</div>
            <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Delete Project?</h3>
            <p style={{ marginBottom: '30px', color: '#666' }}>
              Are you sure you want to delete this project? This action cannot be undone.
            </p>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleDeleteProject}
                style={{
                  flex: 1,
                  padding: '15px',
                  background: '#ff6b6b',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                style={{
                  flex: 1,
                  padding: '15px',
                  background: '#e0e0e0',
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