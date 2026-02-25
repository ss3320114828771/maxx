// app/(dashboard)/settings/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Profile Settings
  const [fullName, setFullName] = useState('Admin User')
  const [email, setEmail] = useState('admin@maxhospital.com')
  const [phone, setPhone] = useState('+1 234 567 8900')
  const [department, setDepartment] = useState('Administration')
  const [role, setRole] = useState('Hospital Administrator')
  const [bio, setBio] = useState('Experienced healthcare administrator with 15+ years in hospital management.')

  // Notification Settings
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(false)
  const [appointmentReminders, setAppointmentReminders] = useState(true)
  const [reportUpdates, setReportUpdates] = useState(true)
  const [marketingEmails, setMarketingEmails] = useState(false)
  const [securityAlerts, setSecurityAlerts] = useState(true)

  // Security Settings
  const [twoFactorAuth, setTwoFactorAuth] = useState(false)
  const [sessionTimeout, setSessionTimeout] = useState('30')
  const [loginAlerts, setLoginAlerts] = useState(true)

  // Appearance Settings
  const [theme, setTheme] = useState('light')
  const [compactView, setCompactView] = useState(false)
  const [fontSize, setFontSize] = useState('medium')

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      alert('Settings saved successfully!')
    }, 1500)
  }

  const handleDeleteAccount = () => {
    setShowDeleteModal(false)
    alert('Account deleted successfully!')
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
          <h1 style={{
            fontSize: '32px',
            marginBottom: '5px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Settings
          </h1>
          <p style={{ color: '#666' }}>Manage your account preferences and settings</p>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          style={{
            padding: '12px 30px',
            background: isSaving ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
          { id: 'profile', label: 'Profile', icon: '👤' },
          { id: 'notifications', label: 'Notifications', icon: '🔔' },
          { id: 'security', label: 'Security', icon: '🔒' },
          { id: 'appearance', label: 'Appearance', icon: '🎨' },
          { id: 'team', label: 'Team', icon: '👥' },
          { id: 'billing', label: 'Billing', icon: '💰' }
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
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
      }}>
        {/* Profile Settings */}
        {activeTab === 'profile' && (
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '25px' }}>Profile Information</h2>
            
            {/* Avatar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              marginBottom: '30px',
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '10px'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '40px'
              }}>
                👤
              </div>
              <div>
                <h3 style={{ fontSize: '18px', marginBottom: '5px' }}>{fullName}</h3>
                <p style={{ color: '#666', marginBottom: '10px' }}>{email}</p>
                <button style={{
                  padding: '8px 20px',
                  background: 'white',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}>
                  Change Avatar
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <div style={{ display: 'grid', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #ddd',
                      fontSize: '16px'
                    }}
                  >
                    <option>Administration</option>
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Pediatrics</option>
                    <option>Emergency</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Role
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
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

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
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
            </div>
          </div>
        )}

        {/* Notification Settings */}
        {activeTab === 'notifications' && (
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '25px' }}>Notification Preferences</h2>
            
            <div style={{ display: 'grid', gap: '20px' }}>
              <ToggleSwitch
                label="Email Notifications"
                description="Receive notifications via email"
                checked={emailNotifications}
                onChange={setEmailNotifications}
              />
              
              <ToggleSwitch
                label="SMS Notifications"
                description="Get text messages for urgent updates"
                checked={smsNotifications}
                onChange={setSmsNotifications}
              />
              
              <ToggleSwitch
                label="Appointment Reminders"
                description="Reminders for upcoming appointments"
                checked={appointmentReminders}
                onChange={setAppointmentReminders}
              />
              
              <ToggleSwitch
                label="Report Updates"
                description="Daily report summaries"
                checked={reportUpdates}
                onChange={setReportUpdates}
              />
              
              <ToggleSwitch
                label="Marketing Emails"
                description="Receive promotional offers and news"
                checked={marketingEmails}
                onChange={setMarketingEmails}
              />
              
              <ToggleSwitch
                label="Security Alerts"
                description="Alerts about account security"
                checked={securityAlerts}
                onChange={setSecurityAlerts}
              />
            </div>
          </div>
        )}

        {/* Security Settings */}
        {activeTab === 'security' && (
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '25px' }}>Security Settings</h2>
            
            <div style={{ marginBottom: '30px' }}>
              <ToggleSwitch
                label="Two-Factor Authentication"
                description="Add an extra layer of security to your account"
                checked={twoFactorAuth}
                onChange={setTwoFactorAuth}
              />
              
              <ToggleSwitch
                label="Login Alerts"
                description="Get alerts for new device logins"
                checked={loginAlerts}
                onChange={setLoginAlerts}
              />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                Session Timeout (minutes)
              </label>
              <select
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                style={{
                  width: '200px',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
              </select>
            </div>

            <div style={{
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '10px'
            }}>
              <h3 style={{ fontSize: '16px', marginBottom: '15px' }}>Change Password</h3>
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
                  cursor: 'pointer',
                  width: '200px'
                }}>
                  Update Password
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Appearance Settings */}
        {activeTab === 'appearance' && (
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '25px' }}>Appearance Settings</h2>
            
            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '15px', fontWeight: 'bold' }}>
                Theme
              </label>
              <div style={{ display: 'flex', gap: '15px' }}>
                {['light', 'dark', 'system'].map(t => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    style={{
                      padding: '10px 30px',
                      background: theme === t ? '#667eea' : 'white',
                      color: theme === t ? 'white' : '#666',
                      border: '2px solid',
                      borderColor: theme === t ? '#667eea' : '#ddd',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textTransform: 'capitalize'
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '15px', fontWeight: 'bold' }}>
                Font Size
              </label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                style={{
                  width: '200px',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>

            <ToggleSwitch
              label="Compact View"
              description="Show more content in less space"
              checked={compactView}
              onChange={setCompactView}
            />
          </div>
        )}

        {/* Team Settings */}
        {activeTab === 'team' && (
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '25px' }}>Team Management</h2>
            
            <button style={{
              padding: '12px 24px',
              background: '#4ecdc4',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              marginBottom: '20px'
            }}>
              + Invite Team Member
            </button>

            <div style={{ display: 'grid', gap: '15px' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: '#f8f9fa',
                  borderRadius: '8px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: '#667eea',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold'
                    }}>
                      {String.fromCharCode(64 + i)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>Team Member {i}</div>
                      <div style={{ fontSize: '14px', color: '#666' }}>member{i}@hospital.com</div>
                    </div>
                  </div>
                  <select style={{
                    padding: '8px',
                    borderRadius: '5px',
                    border: '1px solid #ddd'
                  }}>
                    <option>Admin</option>
                    <option>Editor</option>
                    <option>Viewer</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Billing Settings */}
        {activeTab === 'billing' && (
          <div>
            <h2 style={{ fontSize: '20px', marginBottom: '25px' }}>Billing Information</h2>
            
            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '10px',
              marginBottom: '30px'
            }}>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>Current Plan</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '5px' }}>
                Enterprise
              </div>
              <div style={{ fontSize: '16px', marginBottom: '20px' }}>
                $499/month
              </div>
              <button style={{
                padding: '10px 20px',
                background: 'white',
                color: '#667eea',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}>
                Upgrade Plan
              </button>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '15px' }}>Payment Method</h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '8px'
              }}>
                <span style={{ fontSize: '30px' }}>💳</span>
                <div>
                  <div style={{ fontWeight: 'bold' }}>VISA ending in 4242</div>
                  <div style={{ fontSize: '14px', color: '#666' }}>Expires 12/25</div>
                </div>
                <button style={{
                  marginLeft: 'auto',
                  padding: '8px 15px',
                  background: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>
                  Update
                </button>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', marginBottom: '15px' }}>Billing History</h3>
              <table style={{ width: '100%' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    <th style={{ textAlign: 'left', padding: '10px' }}>Date</th>
                    <th style={{ textAlign: 'left', padding: '10px' }}>Amount</th>
                    <th style={{ textAlign: 'left', padding: '10px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {['Jan 2024', 'Dec 2023', 'Nov 2023'].map((date, i) => (
                    <tr key={i}>
                      <td style={{ padding: '10px' }}>{date}</td>
                      <td style={{ padding: '10px' }}>$499.00</td>
                      <td style={{ padding: '10px' }}>
                        <span style={{
                          background: '#4ecdc420',
                          color: '#4ecdc4',
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '12px'
                        }}>
                          Paid
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
          Once you delete your account, there is no going back. Please be certain.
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
          Delete Account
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
            <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Delete Account?</h3>
            <p style={{ marginBottom: '30px', color: '#666' }}>
              Are you sure you want to delete your account? This action cannot be undone.
            </p>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleDeleteAccount}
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

// Toggle Switch Component
function ToggleSwitch({ label, description, checked, onChange }: {
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      background: '#f8f9fa',
      borderRadius: '10px'
    }}>
      <div>
        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{label}</div>
        <div style={{ fontSize: '14px', color: '#666' }}>{description}</div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        style={{
          width: '60px',
          height: '30px',
          background: checked ? '#4ecdc4' : '#ccc',
          border: 'none',
          borderRadius: '15px',
          position: 'relative',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
      >
        <span style={{
          position: 'absolute',
          width: '26px',
          height: '26px',
          background: 'white',
          borderRadius: '50%',
          top: '2px',
          left: checked ? '32px' : '2px',
          transition: 'all 0.3s'
        }} />
      </button>
    </div>
  )
}