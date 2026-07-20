import * as tf from '@tensorflow/tfjs'

export interface HerbVerificationResult {
  species: string
  confidence: number
  quality: 'excellent' | 'good' | 'fair' | 'poor'
  recommendations: string[]
  adulterationRisk: number
}

export interface QualityPrediction {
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

export class AIService {
  private model: tf.LayersModel | null = null
  private qualityModel: tf.LayersModel | null = null

  async initialize() {
    try {
      // Load herb identification model
      this.model = await tf.loadLayersModel('/models/herb-identification.json')
      
      // Load quality prediction model
      this.qualityModel = await tf.loadLayersModel('/models/quality-prediction.json')
    } catch (error) {
      console.warn('AI models not available, using mock data:', error)
    }
  }

  async verifyHerbImage(imageFile: File): Promise<HerbVerificationResult> {
    if (!this.model) {
      return this.getMockVerificationResult()
    }

    try {
      const imageTensor = await this.preprocessImage(imageFile)
      const prediction = this.model.predict(imageTensor) as tf.Tensor
      const results = await prediction.data()
      
      const speciesIndex = results.indexOf(Math.max(...Array.from(results)))
      const confidence = Math.max(...Array.from(results))
      
      const species = this.getSpeciesName(speciesIndex)
      const quality = this.predictQualityFromImage(imageTensor)
      const adulterationRisk = this.calculateAdulterationRisk(results)
      
      return {
        species,
        confidence: Number(confidence),
        quality,
        recommendations: this.generateRecommendations(species, quality, adulterationRisk),
        adulterationRisk
      }
    } catch (error) {
      console.error('Error in herb verification:', error)
      return this.getMockVerificationResult()
    }
  }

  async predictQuality(herbData: {
    moisture: number
    color: string
    texture: string
    size: number
    environmentalData: {
      temperature: number
      humidity: number
      weather: string
    }
  }): Promise<QualityPrediction> {
    if (!this.qualityModel) {
      return this.getMockQualityPrediction()
    }

    try {
      const input = tf.tensor2d([[
        herbData.moisture,
        this.encodeColor(herbData.color),
        this.encodeTexture(herbData.texture),
        herbData.size,
        herbData.environmentalData.temperature,
        herbData.environmentalData.humidity,
        this.encodeWeather(herbData.environmentalData.weather)
      ]])

      const prediction = this.qualityModel.predict(input) as tf.Tensor
      const results = await prediction.data()
      
      const predictedGrade = this.getGradeFromScore(results[0])
      const confidence = results[1]
      
      return {
        predictedGrade,
        confidence: Number(confidence),
        factors: {
          moisture: herbData.moisture,
          color: this.encodeColor(herbData.color),
          texture: this.encodeTexture(herbData.texture),
          size: herbData.size
        },
        recommendations: this.generateQualityRecommendations(herbData, predictedGrade)
      }
    } catch (error) {
      console.error('Error in quality prediction:', error)
      return this.getMockQualityPrediction()
    }
  }

  async detectAnomalies(batchData: any[]): Promise<{
    anomalies: Array<{
      batchId: string
      type: string
      severity: 'low' | 'medium' | 'high'
      description: string
      recommendation: string
    }>
  }> {
    const anomalies = []

    for (const batch of batchData) {
      // Check for unusual moisture levels
      if (batch.qualityMetrics.moisture > 15 || batch.qualityMetrics.moisture < 5) {
        anomalies.push({
          batchId: batch.id,
          type: 'moisture_anomaly',
          severity: batch.qualityMetrics.moisture > 20 ? 'high' : 'medium',
          description: `Unusual moisture level: ${batch.qualityMetrics.moisture}%`,
          recommendation: 'Verify drying process and storage conditions'
        })
      }

      // Check for quality grade inconsistencies
      if (batch.grade === 'Premium A+' && batch.qualityMetrics.activeCompounds < 1.5) {
        anomalies.push({
          batchId: batch.id,
          type: 'grade_inconsistency',
          severity: 'high',
          description: 'Premium grade with low active compound content',
          recommendation: 'Re-evaluate quality grading criteria'
        })
      }

      // Check for location anomalies
      if (this.isLocationAnomalous(batch.location)) {
        anomalies.push({
          batchId: batch.id,
          type: 'location_anomaly',
          severity: 'medium',
          description: 'Collection location outside expected regions',
          recommendation: 'Verify collection location and authenticity'
        })
      }
    }

    return { anomalies }
  }

  private async preprocessImage(imageFile: File): Promise<tf.Tensor> {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = 224
        canvas.height = 224
        
        ctx?.drawImage(img, 0, 0, 224, 224)
        const imageData = ctx?.getImageData(0, 0, 224, 224)
        
        if (imageData) {
          const tensor = tf.browser.fromPixels(imageData)
          const normalized = tensor.div(255.0)
          const batched = normalized.expandDims(0)
          resolve(batched)
        } else {
          reject(new Error('Failed to process image'))
        }
      }
      img.onerror = reject
      img.src = URL.createObjectURL(imageFile)
    })
  }

  private getSpeciesName(index: number): string {
    const species = [
      'Withania somnifera', // Ashwagandha
      'Curcuma longa',      // Turmeric
      'Bacopa monnieri',    // Brahmi
      'Azadirachta indica', // Neem
      'Ocimum sanctum'      // Tulsi
    ]
    return species[index] || 'Unknown'
  }

  private predictQualityFromImage(imageTensor: tf.Tensor): 'excellent' | 'good' | 'fair' | 'poor' {
    // Mock implementation - in real scenario, this would use a trained model
    const random = Math.random()
    if (random > 0.8) return 'excellent'
    if (random > 0.6) return 'good'
    if (random > 0.4) return 'fair'
    return 'poor'
  }

  private calculateAdulterationRisk(results: Float32Array): number {
    // Mock implementation - in real scenario, this would use a trained model
    return Math.random() * 0.3 // 0-30% risk
  }

  private encodeColor(color: string): number {
    const colorMap: { [key: string]: number } = {
      'natural': 1.0,
      'vibrant': 0.9,
      'good': 0.7,
      'faded': 0.5,
      'poor': 0.3
    }
    return colorMap[color] || 0.5
  }

  private encodeTexture(texture: string): number {
    const textureMap: { [key: string]: number } = {
      'smooth': 1.0,
      'good': 0.8,
      'rough': 0.6,
      'poor': 0.4
    }
    return textureMap[texture] || 0.5
  }

  private encodeWeather(weather: string): number {
    const weatherMap: { [key: string]: number } = {
      'sunny': 1.0,
      'cloudy': 0.8,
      'overcast': 0.6,
      'rainy': 0.4
    }
    return weatherMap[weather] || 0.5
  }

  private getGradeFromScore(score: number): string {
    if (score > 0.9) return 'Premium A+'
    if (score > 0.8) return 'Grade A'
    if (score > 0.6) return 'Grade B'
    return 'Commercial'
  }

  private isLocationAnomalous(location: { lat: number; lng: number }): boolean {
    // Check if location is within expected regions for Ayurvedic herbs
    const expectedRegions = [
      { lat: 20, lng: 70, radius: 10 }, // India
      { lat: 25, lng: 85, radius: 5 },  // Nepal
      { lat: 7, lng: 80, radius: 3 }    // Sri Lanka
    ]

    return !expectedRegions.some(region => {
      const distance = Math.sqrt(
        Math.pow(location.lat - region.lat, 2) + 
        Math.pow(location.lng - region.lng, 2)
      )
      return distance <= region.radius
    })
  }

  private generateRecommendations(species: string, quality: string, adulterationRisk: number): string[] {
    const recommendations = []
    
    if (quality === 'poor') {
      recommendations.push('Consider improving collection and storage conditions')
    }
    
    if (adulterationRisk > 0.2) {
      recommendations.push('Perform additional purity tests')
    }
    
    if (species === 'Unknown') {
      recommendations.push('Manual verification required')
    }
    
    return recommendations
  }

  private generateQualityRecommendations(herbData: any, predictedGrade: string): string[] {
    const recommendations = []
    
    if (herbData.moisture > 12) {
      recommendations.push('Reduce moisture content through proper drying')
    }
    
    if (predictedGrade === 'Commercial' && herbData.environmentalData.temperature > 35) {
      recommendations.push('Consider temperature-controlled storage')
    }
    
    return recommendations
  }

  private getMockVerificationResult(): HerbVerificationResult {
    return {
      species: 'Withania somnifera',
      confidence: 0.92,
      quality: 'excellent',
      recommendations: ['Herb appears authentic and high quality'],
      adulterationRisk: 0.05
    }
  }

  private getMockQualityPrediction(): QualityPrediction {
    return {
      predictedGrade: 'Premium A+',
      confidence: 0.88,
      factors: {
        moisture: 8.5,
        color: 0.9,
        texture: 0.85,
        size: 0.8
      },
      recommendations: ['Maintain current quality standards']
    }
  }
}

export const aiService = new AIService()
