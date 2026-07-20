'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Package, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  AlertTriangle, 
  Activity,
  MapPin,
  Users,
  Zap,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { wsService, type RealtimeEvent, type DashboardMetrics } from '@/lib/websocket'
import { PredictiveAnalytics } from '@/components/analytics/predictive-analytics'

interface RealtimeDashboardProps {
  className?: string
}

export function RealtimeDashboard({ className }: RealtimeDashboardProps) {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalBatches: 0,
    activeBatches: 0,
    completedToday: 0,
    totalQuantity: 0,
    qualityScore: 0,
    alerts: 0,
    realTimeEvents: []
  })
  const [isConnected, setIsConnected] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  useEffect(() => {
    // Connect to WebSocket
    wsService.connect()

    // Subscribe to real-time updates
    const unsubscribeConnected = wsService.subscribe('connected', () => {
      setIsConnected(true)
      wsService.requestDashboardMetrics()
    })

    const unsubscribeDisconnected = wsService.subscribe('disconnected', () => {
      setIsConnected(false)
    })

    const unsubscribeMetrics = wsService.subscribe('metrics_update', (data: DashboardMetrics) => {
      setMetrics(data)
      setLastUpdate(new Date())
      setIsLoading(false)
    })

    const unsubscribeEvents = wsService.subscribe('event', (event: RealtimeEvent) => {
      setMetrics(prev => ({
        ...prev,
        realTimeEvents: [event, ...prev.realTimeEvents.slice(0, 49)] // Keep last 50 events
      }))
    })

    // Load initial data
    loadInitialData()

    return () => {
      unsubscribeConnected()
      unsubscribeDisconnected()
      unsubscribeMetrics()
      unsubscribeEvents()
      wsService.disconnect()
    }
  }, [])

  const loadInitialData = async () => {
    // Simulate initial data load
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setMetrics({
      totalBatches: 24,
      activeBatches: 8,
      completedToday: 5,
      totalQuantity: 156.7,
      qualityScore: 94.2,
      alerts: 2,
      realTimeEvents: []
    })
    setIsLoading(false)
  }

  const refreshData = () => {
    setIsLoading(true)
    wsService.requestDashboardMetrics()
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'batch_created': return <Package className="h-4 w-4 text-blue-600" />
      case 'batch_updated': return <RefreshCw className="h-4 w-4 text-yellow-600" />
      case 'processing_complete': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'lab_result': return <Activity className="h-4 w-4 text-purple-600" />
      case 'alert': return <AlertTriangle className="h-4 w-4 text-red-600" />
      default: return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'high': return 'destructive'
      case 'medium': return 'default'
      case 'low': return 'secondary'
      default: return 'outline'
    }
  }

  // Mock data for charts
  const processingEfficiencyData = [
    { stage: 'Collection', efficiency: 95, avgTime: '2h' },
    { stage: 'Drying', efficiency: 88, avgTime: '72h' },
    { stage: 'Grinding', efficiency: 92, avgTime: '45m' },
    { stage: 'Storage', efficiency: 98, avgTime: '2h' },
    { stage: 'Lab Test', efficiency: 85, avgTime: '24h' }
  ]

  const qualityTrendsData = [
    { month: 'Jan', quality: 92, batches: 15 },
    { month: 'Feb', quality: 94, batches: 18 },
    { month: 'Mar', quality: 96, batches: 22 },
    { month: 'Apr', quality: 94, batches: 20 },
    { month: 'May', quality: 97, batches: 25 },
    { month: 'Jun', quality: 95, batches: 23 }
  ]

  const collectorPerformanceData = [
    { name: 'Rajesh Kumar', batches: 8, quantity: 45.2, quality: 96 },
    { name: 'Priya Nair', batches: 6, quantity: 38.7, quality: 94 },
    { name: 'Suresh Patel', batches: 5, quantity: 32.1, quality: 92 },
    { name: 'Amit Shah', batches: 4, quantity: 28.3, quality: 89 }
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Real-time Dashboard</h1>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Connecting...</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-muted rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Real-time Dashboard</h1>
          <p className="text-muted-foreground">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm text-muted-foreground">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <Button onClick={refreshData} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{metrics.totalBatches}</div>
            <p className="text-xs text-muted-foreground">+2 from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Processing</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{metrics.activeBatches}</div>
            <p className="text-xs text-muted-foreground">In various stages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{metrics.completedToday}</div>
            <p className="text-xs text-muted-foreground">Ready for market</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{metrics.qualityScore}%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="predictions">AI Insights</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Processing Efficiency */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Processing Efficiency
                </CardTitle>
                <CardDescription>Average processing times by stage</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={processingEfficiencyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="stage" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="efficiency" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Quality Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Quality Trends
                </CardTitle>
                <CardDescription>Quality score trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={qualityTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="quality" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Collector Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Collector Performance
              </CardTitle>
              <CardDescription>Top performing collectors this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {collectorPerformanceData.map((collector, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <div className="font-medium">{collector.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {collector.batches} batches • {collector.quantity}kg
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{collector.quality}%</div>
                      <div className="text-sm text-muted-foreground">Quality Score</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Batch Distribution</CardTitle>
                <CardDescription>Distribution of batches by status</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Completed', value: metrics.completedToday, color: '#10b981' },
                        { name: 'Processing', value: metrics.activeBatches, color: '#3b82f6' },
                        { name: 'Pending', value: metrics.totalBatches - metrics.activeBatches - metrics.completedToday, color: '#f59e0b' }
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[
                        { name: 'Completed', value: metrics.completedToday, color: '#10b981' },
                        { name: 'Processing', value: metrics.activeBatches, color: '#3b82f6' },
                        { name: 'Pending', value: metrics.totalBatches - metrics.activeBatches - metrics.completedToday, color: '#f59e0b' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>Collection locations across regions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <span>Rajasthan</span>
                    </div>
                    <Badge variant="secondary">12 batches</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-green-600" />
                      <span>Kerala</span>
                    </div>
                    <Badge variant="secondary">8 batches</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-purple-600" />
                      <span>Tamil Nadu</span>
                    </div>
                    <Badge variant="secondary">6 batches</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-orange-600" />
                      <span>Gujarat</span>
                    </div>
                    <Badge variant="secondary">4 batches</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Real-time Events
              </CardTitle>
              <CardDescription>Live feed of system events and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {metrics.realTimeEvents.length > 0 ? (
                  metrics.realTimeEvents.map((event, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="flex-shrink-0 mt-1">
                        {getEventIcon(event.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{event.batchId}</span>
                          <Badge variant="outline" className="text-xs">
                            {event.type.replace('_', ' ')}
                          </Badge>
                          {event.severity && (
                            <Badge variant={getSeverityColor(event.severity)} className="text-xs">
                              {event.severity}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {event.data?.description || 'System event occurred'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No recent events</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="predictions" className="space-y-6">
          <PredictiveAnalytics batchData={[]} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
