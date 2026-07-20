"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Leaf, MapPin, Calendar, User, FlaskConical, QrCode, AlertCircle } from "lucide-react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { QRScanner } from "@/components/qr/qr-scanner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

export default function TrackPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResult, setSearchResult] = useState<any>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [notFound, setNotFound] = useState(false)
  const { t } = useTranslation()

  const handleSearch = async () => {
    setIsSearching(true)
    setNotFound(false)

    // Simulate API search
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (
      searchQuery.toLowerCase().includes("ash") ||
      searchQuery.includes("2024-001") ||
      searchQuery.includes("0x7a8f")
    ) {
      setSearchResult({
        id: "ASH-2024-001",
        blockchainId: "0x7a8f2b1c9d4e6f3a5b8c1d2e3f4a5b6c7d8e9f0a1b2c3d4e",
        herbName: "Ashwagandha",
        scientificName: "Withania somnifera",
        grade: "Premium A+",
        quantity: "19.2 kg",
        status: "Processing Complete",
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
      })
    } else {
      setNotFound(true)
    }

    setIsSearching(false)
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
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              {t('track.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('track.subtitle')}
            </p>
          </div>

          {/* Search Interface */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                {t('track.searchTitle')}
              </CardTitle>
              <CardDescription>
                {t('track.searchDesc')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="manual" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="manual">{t('track.manualTab')}</TabsTrigger>
                  <TabsTrigger value="qr">{t('track.qrTab')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="manual" className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder={t('track.placeholder') || "Enter batch ID, QR code, or blockchain ID..."}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                      className="flex-1"
                    />
                    <Button onClick={handleSearch} disabled={isSearching || !searchQuery.trim()}>
                      {isSearching ? t('common.loading') : t('common.search')}
                    </Button>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <p className="mb-2">{t('track.tryExamples')}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant="outline"
                        className="cursor-pointer hover:bg-muted"
                        onClick={() => setSearchQuery("ASH-2024-001")}
                      >
                        ASH-2024-001
                      </Badge>
                      <Badge
                        variant="outline"
                        className="cursor-pointer hover:bg-muted"
                        onClick={() => setSearchQuery("0x7a8f2b1c")}
                      >
                        0x7a8f2b1c...
                      </Badge>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="qr" className="space-y-4">
                  <QRScanner
                    onScan={(result) => {
                      setSearchQuery(result)
                      handleSearch()
                    }}
                    title="Scan QR Code"
                    description="Point your camera at a QR code to automatically search for the batch"
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Search Results */}
          {notFound && (
            <Card className="border-destructive/20 bg-destructive/5">
              <CardContent className="pt-6">
                <div className="text-center">
                  <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{t('track.notFoundTitle')}</h3>
                  <p className="text-muted-foreground">{t('track.notFoundDesc')}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {searchResult && (
            <div className="space-y-6">
              {/* Batch Overview */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Leaf className="h-5 w-5 text-primary" />
                        {searchResult.herbName}
                      </CardTitle>
                      <CardDescription className="italic">{searchResult.scientificName}</CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge className="mb-2">{searchResult.grade}</Badge>
                      <div className="text-sm text-muted-foreground">
                        Status: <span className="text-primary font-medium">{searchResult.status}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">{searchResult.quantity}</div>
                      <div className="text-sm text-muted-foreground">{t('track.batchSize')}</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">{searchResult.processing.yield}</div>
                      <div className="text-sm text-muted-foreground">{t('track.processingYield')}</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-green-600">{t('track.verified')}</div>
                      <div className="text-sm text-muted-foreground">{t('track.blockchainStatus')}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Collection Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {t('track.collectionDetails')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{searchResult.collection.location}</div>
                          <div className="text-sm text-muted-foreground font-mono">
                            {searchResult.collection.coordinates}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">Collector</div>
                          <div className="text-sm text-muted-foreground">{searchResult.collection.collector}</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{t('track.collectionDate')}</div>
                          <div className="text-sm text-muted-foreground">{searchResult.collection.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                        <div>
                          <div className="font-medium">{t('track.weatherConditions')}</div>
                          <div className="text-sm text-muted-foreground">{searchResult.collection.weather}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Processing Journey */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <QrCode className="h-5 w-5 text-primary" />
                    {t('track.processingJourney')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <div className="font-medium mb-1">Drying Process</div>
                        <div className="text-sm text-muted-foreground">{searchResult.processing.drying}</div>
                      </div>
                      <div>
                        <div className="font-medium mb-1">Grinding Method</div>
                        <div className="text-sm text-muted-foreground">{searchResult.processing.grinding}</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="font-medium mb-1">Storage Conditions</div>
                        <div className="text-sm text-muted-foreground">{searchResult.processing.storage}</div>
                      </div>
                      <div>
                        <div className="font-medium mb-1">Processing Yield</div>
                        <div className="text-sm text-muted-foreground">{searchResult.processing.yield}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Lab Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FlaskConical className="h-5 w-5 text-primary" />
                    {t('track.labResults')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">{searchResult.labResults.moisture}</div>
                      <div className="text-sm text-muted-foreground">Moisture</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">{searchResult.labResults.ashContent}</div>
                      <div className="text-sm text-muted-foreground">Ash Content</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-primary">{searchResult.labResults.activeCompounds}</div>
                      <div className="text-sm text-muted-foreground">Withanolides</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-lg font-bold text-green-600">VERIFIED</div>
                      <div className="text-sm text-muted-foreground">DNA Auth</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="font-medium">Heavy Metals</span>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        {searchResult.labResults.heavyMetals}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="font-medium">Pesticides</span>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        {searchResult.labResults.pesticides}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Blockchain Verification */}
              <Card>
                <CardHeader>
                  <CardTitle>Blockchain Verification</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium">Verified on Blockchain</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      This product's entire journey has been recorded on an immutable blockchain ledger.
                    </p>
                    <div className="text-xs font-mono text-muted-foreground break-all">
                      Transaction ID: {searchResult.blockchainId}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
