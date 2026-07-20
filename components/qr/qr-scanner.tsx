'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { QrCode, Camera, AlertCircle, CheckCircle } from 'lucide-react'

interface QRScannerProps {
  onScan: (result: string) => void
  onError?: (error: string) => void
  title?: string
  description?: string
}

export function QRScanner({ 
  onScan, 
  onError, 
  title = 'Scan QR Code',
  description = 'Point your camera at a QR code to scan it'
}: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const scanningRef = useRef<boolean>(false)
  
  const [isScanning, setIsScanning] = useState(false)
  const [hasCamera, setHasCamera] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastResult, setLastResult] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => {
      stopCamera()
    }
  }, [])

  const startCamera = async () => {
    try {
      setError(null)

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported on this device')
      }

      // Permission hint (best-effort)
      try {
        const navAny = navigator as any
        if (navAny.permissions?.query) {
          const p = await navAny.permissions.query({ name: 'camera' as any })
          if (p && p.state === 'denied') {
            throw new Error('Camera permission is blocked. Please enable it in browser settings and reload.')
          }
        }
      } catch {}

      const primaryConstraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      }

      let stream: MediaStream | null = null
      try {
        stream = await navigator.mediaDevices.getUserMedia(primaryConstraints)
      } catch {
        // Fallback with relaxed constraints
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      }

      // Validate video track
      const hasTrack = !!stream.getVideoTracks && stream.getVideoTracks().length > 0
      if (!hasTrack) {
        throw new Error('No video track available from camera. Another app may be using it.')
      }

      streamRef.current = stream
      setHasCamera(true)

      if (videoRef.current) {
        const videoEl = videoRef.current
        videoEl.srcObject = stream
        videoEl.muted = true
        videoEl.playsInline = true

        // Ensure playback starts (best-effort)
        const onCanPlay = () => {
          videoEl.removeEventListener('canplay', onCanPlay)
          // When video can play, start scanning loop
          setIsScanning(true)
          scanningRef.current = true
          startQRDetection()
        }
        videoEl.addEventListener('canplay', onCanPlay)
        try { await videoEl.play() } catch {}
      }
    } catch (err: any) {
      let errorMessage = 'Failed to access camera. Please check your camera permissions.'
      if (err?.name === 'NotAllowedError' || /permission/i.test(err?.message || '')) {
        errorMessage = 'Camera access denied. Please allow camera access and try again.'
      } else if (err?.name === 'NotFoundError') {
        errorMessage = 'No camera found on this device.'
      } else if (err?.name === 'OverconstrainedError') {
        errorMessage = 'Requested camera constraints are not supported on this device.'
      } else if (err?.name === 'NotReadableError') {
        errorMessage = 'Camera is already in use by another application.'
      } else if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
        errorMessage = 'Camera requires HTTPS in production. Please use a secure (https://) URL.'
      }

      setError(errorMessage)
      onError?.(errorMessage)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setHasCamera(false)
    setIsScanning(false)
    scanningRef.current = false
  }

  // Attach stream to video when UI flips and ref is ready
  useEffect(() => {
    const videoEl = videoRef.current
    const stream = streamRef.current
    if (!hasCamera || !videoEl || !stream) return
    if ((videoEl as any).srcObject !== stream) {
      videoEl.srcObject = stream as any
    }
    videoEl.muted = true
    videoEl.playsInline = true
    const tryPlay = async () => { try { await videoEl.play() } catch {} }
    tryPlay()
  }, [hasCamera])

  const startQRDetection = () => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (!context) return

    const detectQR = () => {
      if (!scanningRef.current || !video.videoWidth || !video.videoHeight) {
        requestAnimationFrame(detectQR)
        return
      }

      // Set canvas size to match video
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      // Draw video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height)

      // Get image data
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height)
      
      // Simple QR code detection (in a real app, you'd use a proper QR library)
      const qrCode = detectQRCode(imageData)
      
      if (qrCode && qrCode !== lastResult) {
        setLastResult(qrCode)
        onScan(qrCode)
        stopCamera()
      }

      if (scanningRef.current) {
        requestAnimationFrame(detectQR)
      }
    }

    detectQR()
  }

  // Simple QR code detection simulation
  const detectQRCode = (imageData: ImageData): string | null => {
    // This is a mock implementation
    // In a real app, you'd use a library like jsQR or qr-scanner
    const data = imageData.data
    const width = imageData.width
    const height = imageData.height

    // Look for QR code patterns (simplified)
    let qrPatterns = 0
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      
      // Look for high contrast patterns (black/white)
      if (r < 50 && g < 50 && b < 50) {
        qrPatterns++
      }
    }

    // If we detect enough patterns, simulate finding a QR code
    if (qrPatterns > 1000 && Math.random() > 0.95) {
      // Simulate different QR code results
      const mockResults = [
        'ASH-2024-001',
        'TUR-2024-002',
        'BRA-2024-003',
        '0x7a8f2b1c9d4e6f3a5b8c1d2e3f4a5b6c7d8e9f0a1b2c3d4e',
        'https://ayurtrace.com/track/ASH-2024-001'
      ]
      
      return mockResults[Math.floor(Math.random() * mockResults.length)]
    }

    return null
  }

  const handleScan = (result: string) => {
    onScan(result)
  }

  if (!mounted) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg animate-pulse" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <span className="text-sm text-destructive">{error}</span>
          </div>
        )}

        {!hasCamera && (
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <QrCode className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="text-sm text-muted-foreground">Camera not started</p>
              <Button
                type="button"
                onClick={(e) => { e.preventDefault(); startCamera() }}
                disabled={isScanning}
              >
                <Camera className="mr-2 h-4 w-4" />
                Start Scanner
              </Button>
            </div>
          </div>
        )}

        {hasCamera && (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full aspect-video object-cover rounded-lg"
            />
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-primary border-dashed rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="text-xs text-primary font-medium">Scanning...</p>
                  </div>
                </div>
              </div>
            )}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <Button
                onClick={stopCamera}
                variant="outline"
                size="sm"
                className="bg-background/80 backdrop-blur-sm"
              >
                Stop Scanner
              </Button>
            </div>
          </div>
        )}

        {lastResult && (
          <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-green-800">QR Code Scanned!</p>
              <p className="text-xs text-green-600 font-mono break-all">{lastResult}</p>
            </div>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  )
}
