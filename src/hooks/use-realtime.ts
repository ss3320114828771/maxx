// hooks/use-realtime.ts
'use client'

import { useState, useEffect, useCallback } from 'react'

interface RealtimeEvent {
  id: string
  type: 'notification' | 'message' | 'alert' | 'update'
  title: string
  message: string
  timestamp: Date
  read: boolean
  data?: any
}

interface RealtimeOptions {
  enableNotifications?: boolean
  enableAlerts?: boolean
  pollingInterval?: number
}

export default function useRealtime(options: RealtimeOptions = {}) {
  const {
    enableNotifications = true,
    enableAlerts = true,
    pollingInterval = 5000
  } = options

  const [isConnected, setIsConnected] = useState(false)
  const [events, setEvents] = useState<RealtimeEvent[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [latestEvent, setLatestEvent] = useState<RealtimeEvent | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Simulate WebSocket connection
  useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const connect = () => {
      setIsConnected(true)
      setError(null)
      
      // Simulate connection success
      timeoutId = setTimeout(() => {
        addEvent({
          type: 'notification',
          title: 'Connected',
          message: 'Real-time connection established',
          data: { timestamp: new Date() }
        })
      }, 1000)
    }

    const disconnect = () => {
      setIsConnected(false)
      clearTimeout(timeoutId)
    }

    connect()

    return () => {
      disconnect()
    }
  }, [])

  // Polling for updates (simulates real-time data)
  useEffect(() => {
    if (!isConnected) return

    const interval = setInterval(() => {
      // Simulate random events
      if (Math.random() > 0.7) {
        generateRandomEvent()
      }
    }, pollingInterval)

    return () => clearInterval(interval)
  }, [isConnected, pollingInterval])

  // Update unread count whenever events change
  useEffect(() => {
    setUnreadCount(events.filter(e => !e.read).length)
  }, [events])

  const addEvent = (eventData: Partial<RealtimeEvent>) => {
    const newEvent: RealtimeEvent = {
      id: Math.random().toString(36).substring(7),
      type: eventData.type || 'notification',
      title: eventData.title || 'New Update',
      message: eventData.message || 'You have a new update',
      timestamp: new Date(),
      read: false,
      data: eventData.data
    }

    setEvents(prev => [newEvent, ...prev].slice(0, 50)) // Keep last 50 events
    setLatestEvent(newEvent)

    // Show browser notification if enabled
    if (enableNotifications && newEvent.type === 'notification') {
      showBrowserNotification(newEvent)
    }

    // Play sound for alerts if enabled
    if (enableAlerts && newEvent.type === 'alert') {
      playAlertSound()
    }
  }

  const generateRandomEvent = () => {
    const eventTypes: Array<'notification' | 'message' | 'alert' | 'update'> = 
      ['notification', 'message', 'alert', 'update']
    
    const randomType = eventTypes[Math.floor(Math.random() * eventTypes.length)]
    
    const events = {
      notification: {
        title: 'New Notification',
        message: 'You have a new notification'
      },
      message: {
        title: 'New Message',
        message: 'You received a new message'
      },
      alert: {
        title: 'System Alert',
        message: 'Important system alert'
      },
      update: {
        title: 'Data Update',
        message: 'Data has been updated'
      }
    }

    addEvent({
      type: randomType,
      ...events[randomType]
    })
  }

  const showBrowserNotification = (event: RealtimeEvent) => {
    if (!('Notification' in window)) return

    if (Notification.permission === 'granted') {
      new Notification(event.title, {
        body: event.message,
        icon: '/favicon.ico'
      })
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission()
    }
  }

  const playAlertSound = () => {
    // Simple beep sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.setValueAtTime(880, audioContext.currentTime)
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

      oscillator.start()
      oscillator.stop(audioContext.currentTime + 0.5)
    } catch (error) {
      console.log('Audio not supported')
    }
  }

  const markAsRead = (eventId: string) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === eventId ? { ...event, read: true } : event
      )
    )
  }

  const markAllAsRead = () => {
    setEvents(prev =>
      prev.map(event => ({ ...event, read: true }))
    )
  }

  const clearEvents = () => {
    setEvents([])
    setLatestEvent(null)
  }

  const removeEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.id !== eventId))
    if (latestEvent?.id === eventId) {
      setLatestEvent(null)
    }
  }

  const getEventsByType = (type: RealtimeEvent['type']) => {
    return events.filter(event => event.type === type)
  }

  const getUnreadByType = (type: RealtimeEvent['type']) => {
    return events.filter(event => event.type === type && !event.read).length
  }

  // Simulate sending a message
  const sendMessage = useCallback((message: string, recipient?: string) => {
    addEvent({
      type: 'message',
      title: recipient ? `Message to ${recipient}` : 'New Message',
      message,
      data: { recipient, sentAt: new Date() }
    })
  }, [])

  // Simulate data update
  const emitUpdate = useCallback((resource: string, data: any) => {
    addEvent({
      type: 'update',
      title: `${resource} Updated`,
      message: `${resource} has been updated`,
      data: { resource, ...data }
    })
  }, [])

  // Simulate alert
  const sendAlert = useCallback((title: string, message: string, severity: 'info' | 'warning' | 'danger' = 'info') => {
    addEvent({
      type: 'alert',
      title,
      message,
      data: { severity }
    })
  }, [])

  return {
    // State
    isConnected,
    events,
    unreadCount,
    latestEvent,
    error,

    // Event Management
    markAsRead,
    markAllAsRead,
    clearEvents,
    removeEvent,

    // Query Methods
    getEventsByType,
    getUnreadByType,

    // Actions
    sendMessage,
    emitUpdate,
    sendAlert,

    // Connection Status
    reconnect: () => {
      setIsConnected(false)
      setTimeout(() => setIsConnected(true), 1000)
    }
  }
}

// ========== SPECIFIC REAL-TIME HOOKS ==========

// Hook for live patient updates
export function usePatientRealtime(patientId?: number) {
  const realtime = useRealtime({ pollingInterval: 3000 })
  const [patientStatus, setPatientStatus] = useState<any>(null)

  useEffect(() => {
    if (!patientId) return

    const interval = setInterval(() => {
      // Simulate patient status updates
      const statuses = ['Stable', 'Critical', 'Improving', 'Under Observation']
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
      
      setPatientStatus({
        id: patientId,
        status: randomStatus,
        lastUpdated: new Date()
      })

      if (randomStatus === 'Critical') {
        realtime.sendAlert(
          'Critical Patient Alert',
          `Patient ${patientId} is in critical condition`,
          'danger'
        )
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [patientId])

  return {
    ...realtime,
    patientStatus
  }
}

// Hook for live appointment updates
export function useAppointmentRealtime() {
  const realtime = useRealtime({ pollingInterval: 2000 })
  const [upcomingAppointments, setUpcomingAppointments] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate appointment count updates
      const count = Math.floor(Math.random() * 10) + 5
      setUpcomingAppointments(count)

      if (count > 8) {
        realtime.sendAlert(
          'Busy Schedule',
          `You have ${count} upcoming appointments`,
          'warning'
        )
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return {
    ...realtime,
    upcomingAppointments
  }
}

// Hook for live bed availability
export function useBedAvailability() {
  const realtime = useRealtime({ pollingInterval: 5000 })
  const [availableBeds, setAvailableBeds] = useState(25)
  const [totalBeds] = useState(112)

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate bed availability changes
      const change = Math.floor(Math.random() * 5) - 2 // -2 to +2
      const newAvailable = Math.max(0, Math.min(totalBeds, availableBeds + change))
      
      setAvailableBeds(newAvailable)

      if (newAvailable < 5) {
        realtime.sendAlert(
          'Low Bed Availability',
          `Only ${newAvailable} beds available!`,
          'danger'
        )
      }
    }, 8000)

    return () => clearInterval(interval)
  }, [availableBeds])

  return {
    ...realtime,
    availableBeds,
    totalBeds,
    occupancyRate: ((totalBeds - availableBeds) / totalBeds * 100).toFixed(1)
  }
}