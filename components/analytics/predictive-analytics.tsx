'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Brain } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

interface PredictiveAnalyticsProps {
  batchData: any[]
  className?: string
}

interface QualityPrediction {
  batchId: string
  herbName: string
  predictedGrade: string
  confidence: number
  factors: {
    moisture: number
    color: number
    texture: number
    size: number
  }
  recommendations: string[]
}

interface YieldForecast {
  month: string
  predicted: number
  actual: number
  confidence: number
}

interface DemandPrediction {
  herb: string
  current: number
  predicted: number
  trend: 'up' | 'down' | 'stable'
}

interface Anomaly {
  batchId: string
  type: string
  severity: 'low' | 'medium' | 'high'
  description: string
  recommendation: string
}

export function PredictiveAnalytics({ batchData, className }: PredictiveAnalyticsProps) {
  const [qualityPredictions, setQualityPredictions] = useState<QualityPrediction[]>([])
  const [yieldForecast, setYieldForecast] = useState<YieldForecast[]>([])
  const [demandPredictions, setDemandPredictions] = useState<DemandPrediction[]>([])
  const [anomalies, setAnomalies] = useState<Anomaly[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadPredictiveData()
  }, [batchData])

  const loadPredictiveData = async () => {
    setIsLoading(true)
    
    // Simulate AI predictions
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock quality predictions
    const mockQualityPredictions: QualityPrediction[] = batchData.map(batch => ({
      batchId: batch.id,
      herbName: batch.herbName,
      predictedGrade: Math.random() > 0.7 ? 'Premium A+' : Math.random() > 0.5 ? 'Grade A' : 'Grade B',
      confidence: Math.random() * 0.4 + 0.6, // 60-100%
      factors: {
        moisture: batch.qualityMetrics?.moisture || Math.random() * 20,
        color: Math.random() * 100,
        texture: Math.random() * 100,
        size: Math.random() * 100
      },
      recommendations: [
        'Maintain current storage conditions',
        'Monitor moisture levels closely',
        'Consider temperature adjustments'
      ]
    }))

    // Mock yield forecast
    const mockYieldForecast: YieldForecast[] = [
      { month: 'Jan', predicted: 120, actual: 115, confidence: 0.85 },
      { month: 'Feb', predicted: 135, actual: 130, confidence: 0.88 },
      { month: 'Mar', predicted: 150, actual: 145, confidence: 0.82 },
      { month: 'Apr', predicted: 165, actual: 0, confidence: 0.78 },
      { month: 'May', predicted: 180, actual: 0, confidence: 0.75 },
      { month: 'Jun', predicted: 195, actual: 0, confidence: 0.72 }
    ]

    // Mock demand predictions
    const mockDemandPredictions: DemandPrediction[] = [
      { herb: 'Ashwagandha', current: 100, predicted: 120, trend: 'up' },
      { herb: 'Turmeric', current: 80, predicted: 85, trend: 'up' },
      { herb: 'Brahmi', current: 60, predicted: 55, trend: 'down' },
      { herb: 'Neem', current: 90, predicted: 95, trend: 'up' }
    ]

    // Mock anomalies
    const mockAnomalies: Anomaly[] = [
      {
        batchId: 'ASH-2024-001',
        type: 'moisture_anomaly',
        severity: 'medium',
        description: 'Unusual moisture level detected',
        recommendation: 'Verify drying process'
      },
      {
        batchId: 'TUR-2024-002',
        type: 'quality_inconsistency',
        severity: 'high',
        description: 'Grade A batch with low active compounds',
        recommendation: 'Re-evaluate quality grading'
      }
    ]

    setQualityPredictions(mockQualityPredictions)
    setYieldForecast(mockYieldForecast)
    setDemandPredictions(mockDemandPredictions)
    setAnomalies(mockAnomalies)
    setIsLoading(false)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive'
      case 'medium': return 'default'
      case 'low': return 'secondary'
      default: return 'outline'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down': return <TrendingDown className="h-4 w-4 text-red-600" />
      default: return <div className="h-4 w-4 bg-gray-400 rounded-full" />
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Predictive Analytics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center gap-2">
        <Brain className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">Predictive Analytics</h2>
      </div>

      {/* Quality Predictions */}
      <Card>
        <CardHeader>
          <CardTitle>Quality Predictions</CardTitle>
          <CardDescription>AI-powered quality grade predictions for current batches</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualityPredictions.map((prediction) => (
              <div key={prediction.batchId} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{prediction.herbName}</h4>
                  <Badge variant={prediction.predictedGrade === 'Premium A+' ? 'default' : 'secondary'}>
                    {prediction.predictedGrade}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Confidence</span>
                    <span>{(prediction.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <Progress value={prediction.confidence * 100} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    {prediction.recommendations[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Yield Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Yield Forecast</CardTitle>
            <CardDescription>Predicted vs actual yield for the next 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yieldForecast}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  name="Predicted"
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#82ca9d" 
                  strokeWidth={2}
                  name="Actual"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demand Predictions</CardTitle>
            <CardDescription>Expected demand changes for different herbs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {demandPredictions.map((demand) => (
                <div key={demand.herb} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{demand.herb}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Current: {demand.current}kg</span>
                      <span>→</span>
                      <span>Predicted: {demand.predicted}kg</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getTrendIcon(demand.trend)}
                    <span className="text-sm font-medium">
                      {demand.predicted > demand.current ? '+' : ''}
                      {demand.predicted - demand.current}kg
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Anomaly Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Anomaly Detection
          </CardTitle>
          <CardDescription>AI-detected anomalies requiring attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {anomalies.map((anomaly, index) => (
              <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                <div className="flex-shrink-0">
                  <AlertTriangle className={`h-5 w-5 ${
                    anomaly.severity === 'high' ? 'text-red-600' :
                    anomaly.severity === 'medium' ? 'text-yellow-600' :
                    'text-blue-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{anomaly.batchId}</span>
                    <Badge variant={getSeverityColor(anomaly.severity)}>
                      {anomaly.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {anomaly.description}
                  </p>
                  <p className="text-sm text-primary">
                    💡 {anomaly.recommendation}
                  </p>
                </div>
              </div>
            ))}
            {anomalies.length === 0 && (
              <div className="flex items-center gap-2 p-4 text-center text-muted-foreground">
                <CheckCircle className="h-5 w-5" />
                <span>No anomalies detected</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
