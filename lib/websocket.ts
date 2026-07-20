import { io, Socket } from 'socket.io-client'

export interface RealtimeEvent {
  id: string
  type: 'batch_created' | 'batch_updated' | 'processing_complete' | 'lab_result' | 'alert'
  batchId: string
  timestamp: number
  data: any
  severity?: 'low' | 'medium' | 'high'
}

export interface DashboardMetrics {
  totalBatches: number
  activeBatches: number
  completedToday: number
  totalQuantity: number
  qualityScore: number
  alerts: number
  realTimeEvents: RealtimeEvent[]
}

export class WebSocketService {
  private socket: Socket | null = null
  private listeners: Map<string, Function[]> = new Map()

  connect() {
    if (typeof window === 'undefined') return

    this.socket = io(process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001', {
      transports: ['websocket'],
      autoConnect: true
    })

    this.socket.on('connect', () => {
      console.log('Connected to WebSocket server')
      this.emit('connected')
    })

    this.socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server')
      this.emit('disconnected')
    })

    this.socket.on('dashboard_metrics', (data: DashboardMetrics) => {
      this.emit('metrics_update', data)
    })

    this.socket.on('realtime_event', (event: RealtimeEvent) => {
      this.emit('event', event)
    })

    this.socket.on('batch_update', (data: any) => {
      this.emit('batch_update', data)
    })

    this.socket.on('error', (error: any) => {
      console.error('WebSocket error:', error)
      this.emit('error', error)
    })
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  subscribe(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event)!.push(callback)

    return () => {
      const listeners = this.listeners.get(event)
      if (listeners) {
        const index = listeners.indexOf(callback)
        if (index > -1) {
          listeners.splice(index, 1)
        }
      }
    }
  }

  private emit(event: string, data?: any) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.forEach(callback => callback(data))
    }
  }

  // Send events to server
  sendBatchUpdate(batchId: string, data: any) {
    if (this.socket) {
      this.socket.emit('batch_update', { batchId, data })
    }
  }

  sendProcessingComplete(batchId: string, stage: string) {
    if (this.socket) {
      this.socket.emit('processing_complete', { batchId, stage })
    }
  }

  sendLabResult(batchId: string, results: any) {
    if (this.socket) {
      this.socket.emit('lab_result', { batchId, results })
    }
  }

  // Request data from server
  requestDashboardMetrics() {
    if (this.socket) {
      this.socket.emit('get_dashboard_metrics')
    }
  }

  requestBatchHistory(batchId: string) {
    if (this.socket) {
      this.socket.emit('get_batch_history', batchId)
    }
  }
}

export const wsService = new WebSocketService()
