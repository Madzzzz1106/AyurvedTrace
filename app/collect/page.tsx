"use client"

import type React from "react"
import { MobileNav } from "@/components/mobile-nav"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Camera, Leaf, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { CameraCapture } from "@/components/camera/camera-capture"
import { useWhatsAppNotifications } from "@/lib/whatsapp-bot"
import { blockchainService } from "@/lib/blockchain"
import { aiService } from "@/lib/ai-service"
import toast from "react-hot-toast"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

export default function CollectPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [gpsLoading, setGpsLoading] = useState(false)
  const [capturedPhotos, setCapturedPhotos] = useState<File[]>([])
  const [aiVerification, setAiVerification] = useState<any>(null)
  const [blockchainTx, setBlockchainTx] = useState<string | null>(null)
  const { t } = useTranslation()
  
  const { sendCollectionNotification, validatePhoneNumber } = useWhatsAppNotifications()

  const getCurrentLocation = () => {
    setGpsLoading(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          setGpsLoading(false)
        },
        (error) => {
          console.error("Error getting location:", error)
          // Simulate location for demo
          setGpsLocation({
            lat: 26.9124,
            lng: 75.7873,
          })
          setGpsLoading(false)
        },
      )
    } else {
      // Simulate location for demo
      setGpsLocation({
        lat: 26.9124,
        lng: 75.7873,
      })
      setGpsLoading(false)
    }
  }

  const handlePhotoCapture = async (file: File) => {
    setCapturedPhotos(prev => [...prev, file])
    
    // AI verification
    try {
      const verification = await aiService.verifyHerbImage(file)
      setAiVerification(verification)
      toast.success(`AI Verification: ${verification.species} (${(verification.confidence * 100).toFixed(1)}% confidence)`)
    } catch (error) {
      console.error('AI verification failed:', error)
      toast.error('AI verification failed, but photo captured')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Get form data
      const formData = new FormData(e.currentTarget)
      const batchData = {
        id: `ASH-${Date.now()}`,
        herbName: formData.get('herb-species') as string,
        scientificName: 'Withania somnifera',
        quantity: parseFloat(formData.get('quantity') as string),
        grade: formData.get('grade') as string,
        location: {
          lat: gpsLocation?.lat || 0,
          lng: gpsLocation?.lng || 0,
          address: 'Rajasthan, India'
        },
        collector: {
          id: formData.get('collector-id') as string,
          name: formData.get('collector-name') as string,
          phone: formData.get('collector-phone') as string || '+1234567890'
        },
        collectionDate: new Date().toISOString(),
        qualityMetrics: {
          moisture: parseFloat(formData.get('moisture') as string) || 12,
          ashContent: 4.2,
          activeCompounds: 2.1
        },
        labResults: {
          heavyMetals: true,
          pesticides: true,
          microbial: true,
          dnaAuth: true
        }
      }

      // Simulate blockchain transaction
      const mockTx = {
        hash: `0x${Math.random().toString(16).substr(2, 40)}`
      }
      setBlockchainTx(mockTx.hash)
      console.log('Blockchain Transaction:', mockTx)

      // Send WhatsApp notification (demo mode)
      const phoneNumber = formData.get('collector-phone') as string
      if (phoneNumber && validatePhoneNumber(phoneNumber)) {
        try {
          await sendCollectionNotification({
            batchId: batchData.id,
            herbName: batchData.herbName,
            collectorName: batchData.collector.name,
            phoneNumber,
            transactionHash: mockTx.hash
          })
          toast.success('WhatsApp notification sent!')
        } catch (whatsappError) {
          console.log('WhatsApp notification failed:', whatsappError)
          toast.error('WhatsApp notification failed, but collection recorded')
        }
      }

      setIsSubmitting(false)
      setIsSubmitted(true)
      toast.success('Collection recorded successfully!')
    } catch (error) {
      console.error('Submission failed:', error)
      toast.error('Failed to record collection')
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
                AyurTrace
              </span>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              {t('collect.successTitle')}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              {t('collect.successSubtitle')}
            </p>
            <Badge variant="secondary" className="font-mono text-lg px-4 py-2 mb-8">
              {blockchainTx || '0x7a8f2b1c9d4e6f3a5b8c1d2e3f4a5b6c7d8e9f0a1b2c3d4e'}
            </Badge>
            {aiVerification && (
              <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">{t('collect.aiVerificationResults')}</h3>
                <p className="text-sm text-green-700">
                  Species: {aiVerification.species} ({aiVerification.confidence * 100}% confidence)
                </p>
                <p className="text-sm text-green-700">
                  Quality: {aiVerification.quality} | Adulteration Risk: {aiVerification.adulterationRisk * 100}%
                </p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/process">{t('collect.continueProcessing')}</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/collect">{t('collect.recordAnother')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
                AyurTrace
              </span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <LanguageSelector />
              <Button variant="outline" asChild>
                <Link href="/">{t('nav.backToHome', 'Back to Home')}</Link>
              </Button>
            </div>
            {/* Mobile Navigation */}
            <MobileNav />
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              {t('collect.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('collect.subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Collection Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-primary" />
                    {t('collect.herbInformation')}
                  </CardTitle>
                  <CardDescription>{t('collect.herbInfoDesc')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="herb-species">{t('collect.herbSpecies')}</Label>
                    <Select name="herb-species" defaultValue="ashwagandha">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.selectHerbSpecies') || 'Select herb species'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ashwagandha">Ashwagandha (Withania somnifera)</SelectItem>
                        <SelectItem value="turmeric">Turmeric (Curcuma longa)</SelectItem>
                        <SelectItem value="brahmi">Brahmi (Bacopa monnieri)</SelectItem>
                        <SelectItem value="neem">Neem (Azadirachta indica)</SelectItem>
                        <SelectItem value="tulsi">Tulsi (Ocimum sanctum)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity">{t('collect.quantityKg')}</Label>
                    <Input id="quantity" name="quantity" type="number" placeholder={t('collect.enterQuantity') || 'Enter quantity in kg'} defaultValue="25" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="part-used">{t('collect.partUsed')}</Label>
                    <Select name="part-used" defaultValue="root">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.selectPartUsed') || 'Select part used'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="root">Root</SelectItem>
                        <SelectItem value="leaf">Leaf</SelectItem>
                        <SelectItem value="stem">Stem</SelectItem>
                        <SelectItem value="flower">Flower</SelectItem>
                        <SelectItem value="seed">Seed</SelectItem>
                        <SelectItem value="whole-plant">Whole Plant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade">{t('collect.qualityGrade')}</Label>
                    <Select name="grade" defaultValue="premium">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.selectQualityGrade') || 'Select quality grade'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="premium">Premium A+</SelectItem>
                        <SelectItem value="grade-a">Grade A</SelectItem>
                        <SelectItem value="grade-b">Grade B</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Location & Collector */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {t('collect.locationCollector')}
                  </CardTitle>
                  <CardDescription>{t('collect.locationCollectorDesc')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t('collect.gpsLocation')}</Label>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={getCurrentLocation}
                        disabled={gpsLoading}
                        className="flex-1 bg-transparent"
                      >
                        <MapPin className="mr-2 h-4 w-4" />
                        {gpsLoading ? t('collect.gettingLocation') : t('collect.captureGPS')}
                      </Button>
                    </div>
                    {gpsLocation && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium">{t('collect.locationCaptured')}</p>
                        <p className="text-sm text-muted-foreground font-mono">
                          Lat: {gpsLocation.lat.toFixed(6)}, Lng: {gpsLocation.lng.toFixed(6)}
                        </p>
                        <p className="text-sm text-muted-foreground">{t('collect.addressFallback')}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="collector-id">{t('collect.collectorId')}</Label>
                    <Input id="collector-id" name="collector-id" placeholder={t('collect.enterCollectorId') || 'Enter collector ID'} defaultValue="COL-2024-001" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="collector-name">{t('collect.collectorName')}</Label>
                    <Input
                      id="collector-name"
                      name="collector-name"
                      placeholder={t('collect.enterCollectorName') || 'Enter collector name'}
                      defaultValue="Rajesh Kumar"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="collector-phone">{t('collect.phoneNumber')}</Label>
                    <Input
                      id="collector-phone"
                      name="collector-phone"
                      type="tel"
                      placeholder={t('collect.enterPhone') || 'Enter phone number for WhatsApp notifications'}
                      defaultValue="+1234567890"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="collection-date">{t('collect.collectionDate')}</Label>
                    <Input
                      id="collection-date"
                      name="collection-date"
                      type="date"
                      defaultValue={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="collection-time">{t('collect.collectionTime')}</Label>
                    <Input id="collection-time" name="collection-time" type="time" defaultValue="08:30" required />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Environmental Conditions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  {t('collect.environmental')}
                </CardTitle>
                <CardDescription>{t('collect.environmentalDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weather">{t('collect.weatherConditions')}</Label>
                    <Select name="weather" defaultValue="sunny">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.selectWeather') || 'Select weather'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sunny">Sunny</SelectItem>
                        <SelectItem value="cloudy">Cloudy</SelectItem>
                        <SelectItem value="rainy">Rainy</SelectItem>
                        <SelectItem value="overcast">Overcast</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature">{t('collect.temperature')}</Label>
                    <Input id="temperature" name="temperature" type="number" placeholder="Temperature" defaultValue="28" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="humidity">{t('collect.humidity')}</Label>
                    <Input id="humidity" name="humidity" type="number" placeholder="Humidity" defaultValue="65" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quality Assessment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  {t('collect.qualityAssessment')}
                </CardTitle>
                <CardDescription>{t('collect.qualityAssessmentDesc')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="appearance">{t('collect.appearance')}</Label>
                    <Select defaultValue="excellent">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.rateAppearance') || 'Rate appearance'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="color">{t('collect.colorQuality')}</Label>
                    <Select defaultValue="natural">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.rateColor') || 'Rate color'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="natural">Natural/Vibrant</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="faded">Slightly Faded</SelectItem>
                        <SelectItem value="poor">Poor/Discolored</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="moisture">{t('collect.moistureContent')}</Label>
                    <Input id="moisture" name="moisture" type="number" placeholder={t('collect.estimatedMoisture') || 'Estimated moisture'} defaultValue="12" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contamination">{t('collect.contamination')}</Label>
                    <Select defaultValue="none">
                      <SelectTrigger>
                        <SelectValue placeholder={t('collect.checkContamination') || 'Check contamination'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None Visible</SelectItem>
                        <SelectItem value="minimal">Minimal</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">{t('collect.notes')}</Label>
                  <Textarea
                    id="notes"
                    placeholder={t('collect.notesPlaceholder') || 'Any additional observations or notes about the collection...'}
                    defaultValue="Herbs collected from organic farm. Plants appear healthy with no visible disease or pest damage. Collected during optimal morning hours."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Photo Documentation with Camera */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  {t('collect.photoDocumentation')}
                </CardTitle>
                <CardDescription>{t('collect.photoDocumentationDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                {/* NOTE: Render a single camera widget to avoid multiple streams competing. */}
                <div className="grid md:grid-cols-1 gap-4">
                  <CameraCapture
                    key="primary-camera"
                    onCapture={handlePhotoCapture}
                    title={t('collect.cameraTitle')}
                    description={t('collect.cameraDesc')}
                  />
                </div>
                {capturedPhotos.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-2">
                      {t('collect.capturedPhotos', { count: capturedPhotos.length })}
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {capturedPhotos.map((photo, index) => (
                        <Badge key={index} variant="outline">
                          {photo.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <Button type="submit" size="lg" disabled={isSubmitting || !gpsLocation} className="px-8">
                {isSubmitting ? t('collect.submitting') : t('collect.submit')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
