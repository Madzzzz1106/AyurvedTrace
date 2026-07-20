'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Camera, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react'

interface CameraCaptureProps {
  onCapture: (file: File) => void
  onError?: (error: string) => void
  title?: string
  description?: string
  aspectRatio?: 'square' | 'video'
}

export function CameraCapture({ 
  onCapture, 
  onError, 
  title = 'Capture Photo',
  description = 'Take a photo of the herb sample',
  aspectRatio = 'square'
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  
  const [isCapturing, setIsCapturing] = useState(false)
  const [hasCamera, setHasCamera] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [captured, setCaptured] = useState(false)
  const [debugMsg, setDebugMsg] = useState<string>('idle')
  const [mounted, setMounted] = useState(false)

  

  const startCamera = useCallback(async () => {
    try {
      console.log('[Camera] startCamera invoked')
      setDebugMsg('startCamera invoked')
      setError(null)
      setIsCapturing(true)
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported on this device')
      }

      // Check permission state if available
      try {
        const navAny = navigator as any
        if (navAny.permissions && typeof navAny.permissions.query === 'function') {
          const perm = await navAny.permissions.query({ name: 'camera' as any })
          if (perm && perm.state === 'denied') {
            throw new Error('Camera permission is blocked in browser settings. Please enable it and reload.')
          }
        }
      } catch (_) {
        // Ignore permission API errors; continue to request
      }

      // Primary constraints target back camera on mobile
      const primaryConstraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 1280 },
        },
        audio: false,
      }

      let stream: MediaStream | null = null
      try {
        stream = await navigator.mediaDevices.getUserMedia(primaryConstraints)
      } catch (e) {
        // Fallback: relax constraints for wider compatibility (e.g., desktops, Safari)
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      }
      
      // Validate that we actually have a video track
      const hasVideoTrack = !!stream.getVideoTracks && stream.getVideoTracks().length > 0
      if (!hasVideoTrack) {
        throw new Error('No video track available from camera. Another app may be using it, or permissions were denied.')
      }

      streamRef.current = stream
      // Flip UI immediately so the <video> mounts; we'll attach the stream in an effect below as well
      setHasCamera(true)
      if (videoRef.current) {
        const videoEl = videoRef.current
        videoEl.srcObject = stream
        // Ensure inline muted playback for iOS Safari autoplay policy
        videoEl.muted = true
        videoEl.playsInline = true

        // Also listen for canplay as an extra signal the stream is rendering
        const onCanPlay = () => {
          // Set width/height attributes to help layout on some browsers
          if (videoEl.videoWidth && videoEl.videoHeight) {
            videoEl.setAttribute('width', String(videoEl.videoWidth))
            videoEl.setAttribute('height', String(videoEl.videoHeight))
          }
          videoEl.removeEventListener('canplay', onCanPlay)
        }
        videoEl.addEventListener('canplay', onCanPlay)

        // Try to start playback (best effort)
        try {
          await videoEl.play()
        } catch (playErr) {
          console.warn('video.play() failed (will rely on user gesture or canplay):', playErr)
        }
      }
      setIsCapturing(false)
    } catch (err: any) {
      console.error('Camera error:', err)
      let errorMessage = 'Failed to access camera. Please check your camera permissions.'
      
      if (err.name === 'NotAllowedError' || err.message?.toLowerCase?.().includes('permission')) {
        errorMessage = 'Camera access denied. Please allow camera access and try again.'
      } else if (err.name === 'NotFoundError') {
        errorMessage = 'No camera found on this device.'
      } else if (err.name === 'OverconstrainedError') {
        errorMessage = 'The requested camera constraints are not supported by this device.'
      } else if (err.name === 'NotReadableError') {
        errorMessage = 'Camera is already in use by another application.'
      } else if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
        // Most browsers require HTTPS (except localhost) for camera access
        errorMessage = 'Camera requires a secure (HTTPS) connection in production. Please use HTTPS.'
      }
      
      setError(errorMessage)
      onError?.(errorMessage)
      setIsCapturing(false)
    }
  }, [onError])

  // Attach stream to video whenever the UI flips to camera view and the ref is ready
  useEffect(() => {
    const videoEl = videoRef.current
    const stream = streamRef.current
    if (!hasCamera || !videoEl || !stream) return
    // If srcObject is already set, skip
    if ((videoEl as any).srcObject !== stream) {
      videoEl.srcObject = stream as any
    }
    videoEl.muted = true
    videoEl.playsInline = true
    const tryPlay = async () => {
      try { await videoEl.play() } catch {}
    }
    tryPlay()
  }, [hasCamera])

  // Ensure we only render interactive UI after client hydration
  useEffect(() => {
    setMounted(true)
  }, [])

  // Removed auto-start to avoid conflicts when multiple components are rendered

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setHasCamera(false)
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
    }
  }, [])

  // If a stream exists but UI hasn't flipped yet, sync hasCamera
  useEffect(() => {
    if (!hasCamera && streamRef.current) {
      setHasCamera(true)
    }
  }, [hasCamera])

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (!context) return

    // Set canvas size based on aspect ratio
    const size = Math.min(video.videoWidth, video.videoHeight)
    canvas.width = size
    canvas.height = size

    // Calculate crop area for square aspect ratio
    const offsetX = (video.videoWidth - size) / 2
    const offsetY = (video.videoHeight - size) / 2

    // Draw the video frame to canvas
    context.drawImage(
      video,
      offsetX, offsetY, size, size,
      0, 0, size, size
    )

    // Convert canvas to blob
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], `herb-photo-${Date.now()}.jpg`, {
          type: 'image/jpeg'
        })
        
        setCaptured(true)
        onCapture(file)
        
        // Stop camera after capture
        setTimeout(() => {
          stopCamera()
          setCaptured(false)
        }, 2000)
      }
    }, 'image/jpeg', 0.9)
  }, [onCapture, stopCamera])

  const retakePhoto = useCallback(() => {
    setCaptured(false)
    startCamera()
  }, [startCamera])

  if (!mounted) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-square bg-muted rounded-lg animate-pulse" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="h-5 w-5" />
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

        {!hasCamera && !captured && (
          <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <Camera className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="text-sm text-muted-foreground">Camera not started v3</p>
              <Button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  console.log('[Camera] Start button clicked')
                  setDebugMsg('Start clicked')
                  startCamera()
                }}
                disabled={isCapturing}
              >
                <Camera className="mr-2 h-4 w-4" />
                Start Camera v3
              </Button>
              <div className="flex items-center justify-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={async (e) => {
                    e.preventDefault()
                    try {
                      const navAny = navigator as any
                      console.log('[Camera][Diag] permissions', !!navAny.permissions)
                      if (navAny.permissions?.query) {
                        const p = await navAny.permissions.query({ name: 'camera' as any })
                        console.log('[Camera][Diag] permission state =', p?.state)
                      }
                      if (navigator.mediaDevices?.enumerateDevices) {
                        const devices = await navigator.mediaDevices.enumerateDevices()
                        const cams = devices.filter(d => d.kind === 'videoinput')
                        console.log('[Camera][Diag] video inputs =', cams)
                      }
                      if (navigator.mediaDevices?.getUserMedia) {
                        try {
                          const test = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
                          console.log('[Camera][Diag] minimal getUserMedia success, tracks=', test.getVideoTracks().length)
                          test.getTracks().forEach(t => t.stop())
                        } catch (ee:any) {
                          console.error('[Camera][Diag] minimal getUserMedia failed:', ee?.name, ee?.message)
                          setError(`Diagnostic: ${ee?.name || 'Error'} - ${ee?.message || ''}`)
                        }
                      } else {
                        setError('Diagnostic: navigator.mediaDevices.getUserMedia is not supported in this browser.')
                      }
                    } catch (diagErr:any) {
                      console.error('[Camera][Diag] error:', diagErr)
                    }
                  }}
                >
                  Diagnose
                </Button>
              </div>
              <div className="text-xs text-muted-foreground mt-2">
                Debug: hasCamera={String(hasCamera)} isCapturing={String(isCapturing)} err={error ? 'yes' : 'no'} msg={debugMsg}
              </div>
            </div>
          </div>
        )}

        {hasCamera && !captured && (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full aspect-square object-cover rounded-lg"
            />
            <div className="absolute top-2 left-2 text-xs bg-black/40 text-white px-2 py-1 rounded">
              Debug: readyState={videoRef.current?.readyState ?? 'n/a'}
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              <Button
                type="button"
                onClick={capturePhoto}
                size="lg"
                className="rounded-full w-16 h-16"
              >
                <Camera className="h-6 w-6" />
              </Button>
            </div>
          </div>
        )}

        {captured && (
          <div className="space-y-4">
            <div className="aspect-square bg-green-50 border-2 border-green-200 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-2">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto" />
                <p className="text-sm text-green-800 font-medium">Photo Captured!</p>
                <p className="text-xs text-green-600">Processing image...</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="button" onClick={retakePhoto} variant="outline" className="flex-1">
                <RotateCcw className="mr-2 h-4 w-4" />
                Retake
              </Button>
            </div>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  )
}
