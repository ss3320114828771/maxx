// lib/websocket.ts
'use client'

// ========== TYPES ==========

export type WebSocketEventType = 
  | 'connection'
  | 'disconnection'
  | 'message'
  | 'notification'
  | 'alert'
  | 'patient_update'
  | 'appointment_update'
  | 'bed_update'
  | 'staff_update'
  | 'emergency'

export interface WebSocketMessage<T = any> {
  id: string
  type: WebSocketEventType
  channel: string
  data: T
  timestamp: Date
  userId?: number
  read?: boolean
}

export interface WebSocketSubscription {
  channel: string
  callback: (message: WebSocketMessage) => void
}

export interface WebSocketConfig {
  url?: string
  reconnectInterval?: number
  maxReconnectAttempts?: number
  heartbeatInterval?: number
}

// ========== MOCK WEBSOCKET SERVER ==========

class MockWebSocketServer {
  private clients: Set<MockWebSocket> = new Set()
  private messageHistory: WebSocketMessage[] = []
  private channels: Map<string, Set<MockWebSocket>> = new Map()

  constructor() {
    // Start server simulation
    this.simulateActivity()
  }

  registerClient(client: MockWebSocket) {
    this.clients.add(client)
  }

  unregisterClient(client: MockWebSocket) {
    this.clients.delete(client)
    
    // Remove from channels
    this.channels.forEach((clients, channel) => {
      clients.delete(client)
      if (clients.size === 0) {
        this.channels.delete(channel)
      }
    })
  }

  subscribe(client: MockWebSocket, channel: string) {
    if (!this.channels.has(channel)) {
      this.channels.set(channel, new Set())
    }
    this.channels.get(channel)!.add(client)
  }

  unsubscribe(client: MockWebSocket, channel: string) {
    const channelClients = this.channels.get(channel)
    if (channelClients) {
      channelClients.delete(client)
      if (channelClients.size === 0) {
        this.channels.delete(channel)
      }
    }
  }

  broadcast(message: WebSocketMessage, channel?: string) {
    const messageWithId = {
      ...message,
      id: this.generateId(),
      timestamp: new Date()
    }

    this.messageHistory.push(messageWithId)

    if (channel) {
      // Broadcast to specific channel
      const clients = this.channels.get(channel)
      if (clients) {
        clients.forEach(client => {
          client.receiveMessage(messageWithId)
        })
      }
    } else {
      // Broadcast to all clients
      this.clients.forEach(client => {
        client.receiveMessage(messageWithId)
      })
    }
  }

  private simulateActivity() {
    setInterval(() => {
      // Simulate random events
      const events: WebSocketMessage[] = [
        {
          id: this.generateId(),
          type: 'patient_update',
          channel: 'patients',
          data: { patientId: Math.floor(Math.random() * 100) + 1, status: 'updated' },
          timestamp: new Date()
        },
        {
          id: this.generateId(),
          type: 'appointment_update',
          channel: 'appointments',
          data: { appointmentId: Math.floor(Math.random() * 50) + 1, status: 'scheduled' },
          timestamp: new Date()
        },
        {
          id: this.generateId(),
          type: 'bed_update',
          channel: 'beds',
          data: { 
            department: 'Emergency', 
            available: Math.floor(Math.random() * 10),
            total: 15 
          },
          timestamp: new Date()
        }
      ]

      const randomEvent = events[Math.floor(Math.random() * events.length)]
      this.broadcast(randomEvent, randomEvent.channel)
    }, 10000) // Every 10 seconds
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15)
  }

  getHistory(): WebSocketMessage[] {
    return this.messageHistory
  }
}

// ========== MOCK WEBSOCKET CLIENT ==========

class MockWebSocket {
  private server: MockWebSocketServer
  private subscriptions: Map<string, Set<(message: WebSocketMessage) => void>> = new Map()
  private reconnectAttempts = 0
  private reconnectTimer?: NodeJS.Timeout
  private heartbeatTimer?: NodeJS.Timeout
  
  public isConnected = false
  public onConnect?: () => void
  public onDisconnect?: () => void
  public onMessage?: (message: WebSocketMessage) => void
  public onError?: (error: Error) => void

  constructor(
    private config: WebSocketConfig = {},
    private serverInstance?: MockWebSocketServer
  ) {
    this.server = serverInstance || new MockWebSocketServer()
    this.config = {
      reconnectInterval: 3000,
      maxReconnectAttempts: 5,
      heartbeatInterval: 30000,
      ...config
    }
  }

  connect(): void {
    try {
      this.server.registerClient(this)
      this.isConnected = true
      this.reconnectAttempts = 0
      
      if (this.onConnect) {
        this.onConnect()
      }

      this.startHeartbeat()
    } catch (error) {
      if (this.onError) {
        this.onError(error as Error)
      }
      this.handleReconnect()
    }
  }

  disconnect(): void {
    this.isConnected = false
    this.stopHeartbeat()
    this.stopReconnect()
    
    this.server.unregisterClient(this)
    
    if (this.onDisconnect) {
      this.onDisconnect()
    }
  }

  subscribe(channel: string, callback: (message: WebSocketMessage) => void): void {
    if (!this.subscriptions.has(channel)) {
      this.subscriptions.set(channel, new Set())
      this.server.subscribe(this, channel)
    }
    this.subscriptions.get(channel)!.add(callback)
  }

  unsubscribe(channel: string, callback?: (message: WebSocketMessage) => void): void {
    if (callback) {
      const callbacks = this.subscriptions.get(channel)
      if (callbacks) {
        callbacks.delete(callback)
        if (callbacks.size === 0) {
          this.subscriptions.delete(channel)
          this.server.unsubscribe(this, channel)
        }
      }
    } else {
      this.subscriptions.delete(channel)
      this.server.unsubscribe(this, channel)
    }
  }

  send(channel: string, type: WebSocketEventType, data: any): void {
    if (!this.isConnected) {
      throw new Error('WebSocket is not connected')
    }

    const message: WebSocketMessage = {
      id: this.generateId(),
      type,
      channel,
      data,
      timestamp: new Date()
    }

    this.server.broadcast(message, channel)
  }

  receiveMessage(message: WebSocketMessage): void {
    // Call channel-specific callbacks
    const channelCallbacks = this.subscriptions.get(message.channel)
    if (channelCallbacks) {
      channelCallbacks.forEach(callback => {
        try {
          callback(message)
        } catch (error) {
          console.error('Error in subscription callback:', error)
        }
      })
    }

    // Call global message handler
    if (this.onMessage) {
      this.onMessage(message)
    }
  }

  private startHeartbeat(): void {
    this.heartbeatTimer = setInterval(() => {
      if (this.isConnected) {
        // Send heartbeat
        this.send('system', 'connection', { type: 'heartbeat' })
      }
    }, this.config.heartbeatInterval)
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer)
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < (this.config.maxReconnectAttempts || 5)) {
      this.reconnectTimer = setTimeout(() => {
        this.reconnectAttempts++
        this.connect()
      }, this.config.reconnectInterval)
    }
  }

  private stopReconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
    }
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15)
  }

  getSubscriptions(): string[] {
    return Array.from(this.subscriptions.keys())
  }
}

// ========== WEBSOCKET MANAGER ==========

class WebSocketManager {
  private static instance: WebSocketManager
  private client: MockWebSocket | null = null
  private listeners: Map<string, Set<(message: WebSocketMessage) => void>> = new Map()
  private messageHistory: WebSocketMessage[] = []
  private connectionCallbacks: Set<(connected: boolean) => void> = new Set()

  private constructor() {}

  static getInstance(): WebSocketManager {
    if (!WebSocketManager.instance) {
      WebSocketManager.instance = new WebSocketManager()
    }
    return WebSocketManager.instance
  }

  initialize(config?: WebSocketConfig): void {
    if (!this.client) {
      this.client = new MockWebSocket(config)
      
      this.client.onConnect = () => {
        this.notifyConnectionChange(true)
      }

      this.client.onDisconnect = () => {
        this.notifyConnectionChange(false)
      }

      this.client.onMessage = (message) => {
        this.messageHistory.push(message)
        this.notifyListeners(message)
      }

      this.client.onError = (error) => {
        console.error('WebSocket error:', error)
      }
    }
  }

  connect(): void {
    if (this.client && !this.client.isConnected) {
      this.client.connect()
    }
  }

  disconnect(): void {
    if (this.client && this.client.isConnected) {
      this.client.disconnect()
    }
  }

  subscribe(channel: string, callback: (message: WebSocketMessage) => void): () => void {
    if (!this.listeners.has(channel)) {
      this.listeners.set(channel, new Set())
      this.client?.subscribe(channel, callback)
    }
    this.listeners.get(channel)!.add(callback)

    // Return unsubscribe function
    return () => this.unsubscribe(channel, callback)
  }

  unsubscribe(channel: string, callback: (message: WebSocketMessage) => void): void {
    const channelListeners = this.listeners.get(channel)
    if (channelListeners) {
      channelListeners.delete(callback)
      if (channelListeners.size === 0) {
        this.listeners.delete(channel)
        this.client?.unsubscribe(channel)
      }
    }
  }

  send(channel: string, type: WebSocketEventType, data: any): void {
    if (this.client?.isConnected) {
      this.client.send(channel, type, data)
    } else {
      throw new Error('WebSocket is not connected')
    }
  }

  onConnectionChange(callback: (connected: boolean) => void): () => void {
    this.connectionCallbacks.add(callback)
    return () => {
      this.connectionCallbacks.delete(callback)
    }
  }

  private notifyListeners(message: WebSocketMessage): void {
    const listeners = this.listeners.get(message.channel)
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(message)
        } catch (error) {
          console.error('Error in listener:', error)
        }
      })
    }
  }

  private notifyConnectionChange(connected: boolean): void {
    this.connectionCallbacks.forEach(callback => {
      try {
        callback(connected)
      } catch (error) {
        console.error('Error in connection callback:', error)
      }
    })
  }

  isConnected(): boolean {
    return this.client?.isConnected || false
  }

  getHistory(): WebSocketMessage[] {
    return this.messageHistory
  }

  clearHistory(): void {
    this.messageHistory = []
  }

  getSubscriptions(): string[] {
    return this.client?.getSubscriptions() || []
  }
}

// ========== REACT HOOK ==========

import { useState, useEffect, useCallback } from 'react'

export function useWebSocket() {
  const manager = WebSocketManager.getInstance()
  const [isConnected, setIsConnected] = useState(manager.isConnected())
  const [messages, setMessages] = useState<WebSocketMessage[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Initialize WebSocket
    try {
      manager.initialize()
      manager.connect()

      const unsubscribe = manager.onConnectionChange((connected) => {
        setIsConnected(connected)
      })

      return () => {
        unsubscribe()
        manager.disconnect()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect')
    }
  }, [])

  const subscribe = useCallback((channel: string, callback: (message: WebSocketMessage) => void) => {
    return manager.subscribe(channel, (message) => {
      setMessages(prev => [message, ...prev].slice(0, 50))
      callback(message)
    })
  }, [])

  const send = useCallback((channel: string, type: WebSocketEventType, data: any) => {
    try {
      manager.send(channel, type, data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message')
    }
  }, [])

  return {
    isConnected,
    messages,
    error,
    subscribe,
    send,
    getHistory: manager.getHistory,
    clearHistory: manager.clearHistory
  }
}

// ========== CHANNEL-SPECIFIC HOOKS ==========

export function usePatientChannel(patientId?: number) {
  const { subscribe, isConnected } = useWebSocket()
  const [patientData, setPatientData] = useState<any>(null)

  useEffect(() => {
    if (!isConnected || !patientId) return

    const unsubscribe = subscribe('patients', (message) => {
      if (message.data.patientId === patientId) {
        setPatientData(message.data)
      }
    })

    return unsubscribe
  }, [patientId, isConnected])

  return { patientData }
}

export function useAppointmentChannel() {
  const { subscribe, isConnected } = useWebSocket()
  const [appointments, setAppointments] = useState<any[]>([])

  useEffect(() => {
    if (!isConnected) return

    const unsubscribe = subscribe('appointments', (message) => {
      setAppointments(prev => [message.data, ...prev].slice(0, 20))
    })

    return unsubscribe
  }, [isConnected])

  return { appointments }
}

export function useBedChannel() {
  const { subscribe, isConnected } = useWebSocket()
  const [bedData, setBedData] = useState<any>(null)

  useEffect(() => {
    if (!isConnected) return

    const unsubscribe = subscribe('beds', (message) => {
      setBedData(message.data)
    })

    return unsubscribe
  }, [isConnected])

  return { bedData }
}

// ========== EXPORTS ==========

export const websocket = {
  manager: WebSocketManager.getInstance(),
  useWebSocket,
  usePatientChannel,
  useAppointmentChannel,
  useBedChannel
}

export default websocket