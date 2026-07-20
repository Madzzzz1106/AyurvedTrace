"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { QrCode, Leaf, Download, Share2, MapPin, Calendar, User, FlaskConical, Printer } from "lucide-react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

export default function QRPortalPage() {
  const [qrGenerated, setQrGenerated] = useState(false)
  const { t } = useTranslation()
  const svgRef = useRef<SVGSVGElement | null>(null)

  const generateQR = () => {
    setQrGenerated(true)
  }

  // Convert inline SVG to PNG and download
  const handleDownload = useCallback(() => {
    const svg = svgRef.current
    if (!svg) return
    const serializer = new XMLSerializer()
    const svgString = serializer.serializeToString(svg)
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)

    // Draw on canvas to export PNG for broad compatibility
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      // Match SVG viewBox size
      canvas.width = 200
      canvas.height = 200
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      URL.revokeObjectURL(url)
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return
        const dl = document.createElement('a')
        dl.href = URL.createObjectURL(pngBlob)
        dl.download = `qr-${Date.now()}.png`
        document.body.appendChild(dl)
        dl.click()
        dl.remove()
      }, 'image/png')
    }
    img.src = url
  }, [])

  // Open system print dialog with the QR image
  const handlePrint = useCallback(() => {
    const svg = svgRef.current
    if (!svg) return
    const serializer = new XMLSerializer()
    const svgString = serializer.serializeToString(svg)
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      const printWindow = window.open('', 'PRINT', 'height=600,width=600')
      if (!printWindow) return
      printWindow.document.write('<html><head><title>QR</title></head><body style="margin:0; display:flex; align-items:center; justify-content:center;">')
      printWindow.document.write(`<img src="${img.src}" style="width:300px;height:300px;"/>`)
      printWindow.document.write('</body></html>')
      printWindow.document.close()
      printWindow.focus()
      printWindow.onload = () => {
        printWindow.print()
        printWindow.close()
      }
      URL.revokeObjectURL(url)
    }
    img.src = url
  }, [])

  const batchData = {
    id: "ASH-2024-001",
    blockchainId: "0x7a8f2b1c9d4e6f3a5b8c1d2e3f4a5b6c7d8e9f0a1b2c3d4e",
    herbName: "Ashwagandha",
    scientificName: "Withania somnifera",
    grade: "Premium A+",
    quantity: "19.2 kg",
    collection: {
      location: "Rajasthan, India",
      coordinates: "26.9124°N, 75.7873°E",
      collector: "Rajesh Kumar",
      date: "March 15, 2024",
      weather: "Sunny, 28°C",
    },
    processing: {
      drying: "Sun dried for 72 hours",
      grinding: "40 mesh, hammer mill",
      storage: "Airtight containers, 25°C",
      yield: "96%",
    },
    labResults: {
      moisture: "7.8%",
      ashContent: "4.2%",
      activeCompounds: "2.1%",
      heavyMetals: "PASSED",
      pesticides: "NOT DETECTED",
      microbial: "WITHIN LIMITS",
      dnaAuth: "CONFIRMED",
    },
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
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              {t('qr.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('qr.subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* QR Code Generation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-primary" />
                  {t('qr.generationTitle')}
                </CardTitle>
                <CardDescription>{t('qr.generationDesc', { id: batchData.id })}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  {!qrGenerated ? (
                    <div className="space-y-4">
                      <div className="w-48 h-48 mx-auto border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <QrCode className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">{t('qr.placeholder')}</p>
                        </div>
                      </div>
                      <Button onClick={generateQR} className="w-full">
                        {t('qr.generate')}
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Simulated QR Code */}
                      <div className="w-48 h-48 mx-auto bg-white border rounded-lg p-4 shadow-sm">
                        <svg ref={svgRef} viewBox="0 0 200 200" className="w-full h-full">
                          {/* QR Code pattern simulation */}
                          <rect width="200" height="200" fill="white" />
                          {/* Corner squares */}
                          <rect x="10" y="10" width="60" height="60" fill="black" />
                          <rect x="20" y="20" width="40" height="40" fill="white" />
                          <rect x="30" y="30" width="20" height="20" fill="black" />

                          <rect x="130" y="10" width="60" height="60" fill="black" />
                          <rect x="140" y="20" width="40" height="40" fill="white" />
                          <rect x="150" y="30" width="20" height="20" fill="black" />

                          <rect x="10" y="130" width="60" height="60" fill="black" />
                          <rect x="20" y="140" width="40" height="40" fill="white" />
                          <rect x="30" y="150" width="20" height="20" fill="black" />

                          {/* Data pattern */}
                          <rect x="80" y="20" width="10" height="10" fill="black" />
                          <rect x="100" y="20" width="10" height="10" fill="black" />
                          <rect x="80" y="40" width="10" height="10" fill="black" />
                          <rect x="110" y="40" width="10" height="10" fill="black" />
                          <rect x="90" y="60" width="10" height="10" fill="black" />
                          <rect x="120" y="60" width="10" height="10" fill="black" />

                          <rect x="20" y="80" width="10" height="10" fill="black" />
                          <rect x="40" y="80" width="10" height="10" fill="black" />
                          <rect x="60" y="80" width="10" height="10" fill="black" />
                          <rect x="80" y="80" width="10" height="10" fill="black" />
                          <rect x="100" y="80" width="10" height="10" fill="black" />
                          <rect x="120" y="80" width="10" height="10" fill="black" />
                          <rect x="140" y="80" width="10" height="10" fill="black" />
                          <rect x="160" y="80" width="10" height="10" fill="black" />
                          <rect x="180" y="80" width="10" height="10" fill="black" />

                          <rect x="30" y="100" width="10" height="10" fill="black" />
                          <rect x="50" y="100" width="10" height="10" fill="black" />
                          <rect x="90" y="100" width="10" height="10" fill="black" />
                          <rect x="130" y="100" width="10" height="10" fill="black" />
                          <rect x="170" y="100" width="10" height="10" fill="black" />
                        </svg>
                      </div>

                      <div className="space-y-2">
                        <Badge variant="secondary" className="font-mono text-xs">
                          QR-{batchData.id}-{Date.now().toString().slice(-6)}
                        </Badge>
                        <p className="text-sm text-muted-foreground">{t('qr.scanHint')}</p>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 bg-transparent" onClick={handleDownload}>
                          <Download className="mr-2 h-4 w-4" />
                          {t('qr.download', 'Download')}
                        </Button>
                        <Button variant="outline" className="flex-1 bg-transparent" onClick={handlePrint}>
                          <Printer className="mr-2 h-4 w-4" />
                          {t('qr.print', 'Print QR')}
                        </Button>
                        <Button variant="outline" className="flex-1 bg-transparent">
                          <Share2 className="mr-2 h-4 w-4" />
                          {t('qr.share', 'Share')}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-4 border-t border-border">
                  <h4 className="font-semibold">{t('qr.infoTitle')}</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('qr.batchId')}</span>
                      <span className="font-mono">{batchData.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('qr.blockchainId')}</span>
                      <span className="font-mono text-xs">{batchData.blockchainId.slice(0, 12)}...</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('qr.generated')}</span>
                      <span>{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Consumer Portal Preview */}
            <Card>
              <CardHeader>
                <CardTitle>{t('qr.consumerPreviewTitle')}</CardTitle>
                <CardDescription>{t('qr.consumerPreviewDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg p-4 bg-muted/30">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="text-center pb-4 border-b border-border">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Leaf className="h-6 w-6 text-primary" />
                        <span className="text-lg font-bold font-[family-name:var(--font-playfair)]">AyurTrace</span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground">{batchData.herbName}</h3>
                      <p className="text-sm text-muted-foreground italic">{batchData.scientificName}</p>
                      <Badge className="mt-2">{batchData.grade}</Badge>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-2 bg-background rounded">
                        <div className="text-lg font-bold text-primary">{batchData.quantity}</div>
                        <div className="text-xs text-muted-foreground">Batch Size</div>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <div className="text-lg font-bold text-primary">{batchData.processing.yield}</div>
                        <div className="text-xs text-muted-foreground">Processing Yield</div>
                      </div>
                    </div>

                    {/* Key Information */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{batchData.collection.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>Collected {batchData.collection.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-primary" />
                        <span>By {batchData.collection.collector}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <FlaskConical className="h-4 w-4 text-primary" />
                        <span>Lab Verified & Authenticated</span>
                      </div>
                    </div>

                    <Button size="sm" className="w-full">
                      {t('qr.viewFull')}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Consumer Portal Full View */}
          {qrGenerated && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>{t('qr.fullPortalTitle')}</CardTitle>
                <CardDescription>{t('qr.fullPortalDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Collection Information */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      {t('track.collectionDetails')}
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Location:</span>
                          <span>{batchData.collection.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Coordinates:</span>
                          <span className="font-mono text-sm">{batchData.collection.coordinates}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Collector:</span>
                          <span>{batchData.collection.collector}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date:</span>
                          <span>{batchData.collection.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Weather:</span>
                          <span>{batchData.collection.weather}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Processing Information */}
                  <div className="border-t border-border pt-6">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <QrCode className="h-5 w-5 text-primary" />
                      {t('track.processingJourney')}
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Drying:</span>
                          <span>{batchData.processing.drying}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Grinding:</span>
                          <span>{batchData.processing.grinding}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Storage:</span>
                          <span>{batchData.processing.storage}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Yield:</span>
                          <span>{batchData.processing.yield}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lab Results */}
                  <div className="border-t border-border pt-6">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <FlaskConical className="h-5 w-5 text-primary" />
                      {t('track.labResults')}
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-lg font-bold text-primary">{batchData.labResults.moisture}</div>
                        <div className="text-sm text-muted-foreground">Moisture</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-lg font-bold text-primary">{batchData.labResults.ashContent}</div>
                        <div className="text-sm text-muted-foreground">Ash Content</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-lg font-bold text-primary">{batchData.labResults.activeCompounds}</div>
                        <div className="text-sm text-muted-foreground">Withanolides</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-lg font-bold text-green-600">VERIFIED</div>
                        <div className="text-sm text-muted-foreground">DNA Auth</div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                        <span className="font-medium">Heavy Metals</span>
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          {batchData.labResults.heavyMetals}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                        <span className="font-medium">Pesticides</span>
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          {batchData.labResults.pesticides}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Blockchain Verification */}
                  <div className="border-t border-border pt-6">
                    <h3 className="text-lg font-semibold mb-3">{t('qr.blockchainVerification')}</h3>
                    <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="font-medium">{t('qr.verifiedOnChain')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{t('qr.onChainText')}</p>
                      <div className="text-xs font-mono text-muted-foreground break-all">
                        {t('qr.txId')} {batchData.blockchainId}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
