import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, MapPin, Shield, QrCode, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { LanguageSelector } from "@/components/language-selector"
import { 
  AnimatedCard, 
  FadeIn, 
  SlideIn, 
  ScaleIn, 
  Pulse, 
  LeafSway, 
  PlantGrow, 
  HerbGlow, 
  NatureFloat, 
  Bloom 
} from "@/components/animations/animated-card"
import { PlantBackground } from "@/components/plant-background"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Plant Background */}
      <PlantBackground />
      
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LeafSway>
                <Leaf className="h-8 w-8 text-primary" />
              </LeafSway>
              <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
                AyurTrace
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/track" className="nav-item text-muted-foreground hover:text-foreground transition-colors">
                Track Herbs
              </Link>
              <Link href="/collect" className="nav-item text-muted-foreground hover:text-foreground transition-colors">
                Collection
              </Link>
              <Link href="/process" className="nav-item text-muted-foreground hover:text-foreground transition-colors">
                Processing
              </Link>
              <Link href="/dashboard" className="nav-item text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <LanguageSelector />
              <Button className="btn-primary">Get Started</Button>
            </div>
            <MobileNav />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <FadeIn delay={0.2}>
            <Badge variant="secondary" className="mb-4">
              Blockchain-Powered Traceability
            </Badge>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 font-[family-name:var(--font-playfair)] text-balance">
              Authentic Ayurvedic Herbs, <span className="text-primary">Verified Journey</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
              Track every step of your Ayurvedic herbs from harvest to your hands. Ensure authenticity, sustainability,
              and quality with blockchain-powered transparency.
            </p>
          </FadeIn>
          <FadeIn delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 btn-primary" asChild>
                <Link href="/login">
                  <QrCode className="mr-2 h-5 w-5" />
                  Get Started
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                <Link href="/track">
                  Track Herbs
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-muted/30 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              Complete Traceability Solution
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From geo-tagged collection to consumer verification, every step is recorded on the blockchain
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PlantGrow delay={0.1}>
              <Card className="card hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <HerbGlow>
                    <MapPin className="h-10 w-10 text-primary mb-2" />
                  </HerbGlow>
                  <CardTitle>Geo-Tagged Collection</CardTitle>
                  <CardDescription>
                    GPS-verified harvest locations with collector ID, timestamp, and quality metrics
                  </CardDescription>
                </CardHeader>
              </Card>
            </PlantGrow>

            <PlantGrow delay={0.2}>
              <Card className="card hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <HerbGlow>
                    <Shield className="h-10 w-10 text-primary mb-2" />
                  </HerbGlow>
                  <CardTitle>Blockchain Security</CardTitle>
                  <CardDescription>
                    Immutable records on Hyperledger Fabric with smart contract validation
                  </CardDescription>
                </CardHeader>
              </Card>
            </PlantGrow>

            <PlantGrow delay={0.3}>
              <Card className="card hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <HerbGlow>
                    <TrendingUp className="h-10 w-10 text-primary mb-2" />
                  </HerbGlow>
                  <CardTitle>Processing Workflow</CardTitle>
                  <CardDescription>Track drying, grinding, storage, and lab verification at every stage</CardDescription>
                </CardHeader>
              </Card>
            </PlantGrow>

            <PlantGrow delay={0.4}>
              <Card className="card hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <HerbGlow>
                    <QrCode className="h-10 w-10 text-primary mb-2" />
                  </HerbGlow>
                  <CardTitle>QR Code Verification</CardTitle>
                  <CardDescription>Instant consumer access to complete provenance and authenticity data</CardDescription>
                </CardHeader>
              </Card>
            </PlantGrow>

            <PlantGrow delay={0.5}>
              <Card className="card hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <HerbGlow>
                    <Users className="h-10 w-10 text-primary mb-2" />
                  </HerbGlow>
                  <CardTitle>Stakeholder Dashboard</CardTitle>
                  <CardDescription>Real-time tracking for farmers, processors, retailers, and consumers</CardDescription>
                </CardHeader>
              </Card>
            </PlantGrow>

            <PlantGrow delay={0.6}>
              <Card className="card hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <HerbGlow>
                    <Leaf className="h-10 w-10 text-primary mb-2" />
                  </HerbGlow>
                  <CardTitle>Sustainability Metrics</CardTitle>
                  <CardDescription>
                    Fair-trade status, environmental impact, and ethical sourcing verification
                  </CardDescription>
                </CardHeader>
              </Card>
            </PlantGrow>
          </div>
        </div>
      </section>

      {/* Sample Herb Showcase */}
      <section className="py-16 px-4 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              Featured: Ashwagandha Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              Follow a sample herb through our complete traceability system
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <Bloom delay={0.2}>
              <Card className="card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LeafSway>
                      <Leaf className="h-5 w-5 text-primary" />
                    </LeafSway>
                    Ashwagandha Root
                  </CardTitle>
                  <CardDescription>Withania somnifera</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Harvest Location</span>
                    <Badge variant="outline">Rajasthan, India</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Collection Date</span>
                    <Badge variant="outline">March 15, 2024</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Quality Grade</span>
                    <Badge className="bg-primary">Premium A+</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Blockchain ID</span>
                    <Badge variant="secondary" className="font-mono text-xs">
                      0x7a8f...3d2e
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Bloom>

            <div className="space-y-4">
              <NatureFloat delay={0.3}>
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold">Geo-Tagged Collection</h4>
                    <p className="text-sm text-muted-foreground">GPS coordinates recorded at harvest</p>
                  </div>
                </div>
              </NatureFloat>

              <NatureFloat delay={0.4}>
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold">Processing & Drying</h4>
                    <p className="text-sm text-muted-foreground">Traditional sun-drying methods documented</p>
                  </div>
                </div>
              </NatureFloat>

              <NatureFloat delay={0.5}>
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold">Lab Verification</h4>
                    <p className="text-sm text-muted-foreground">Purity, potency, and safety testing completed</p>
                  </div>
                </div>
              </NatureFloat>

              <NatureFloat delay={0.6}>
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold">Consumer Ready</h4>
                    <p className="text-sm text-muted-foreground">QR code generated for full traceability</p>
                  </div>
                </div>
              </NatureFloat>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground relative z-10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-playfair)]">
            Ready to Trace Your Herbs?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join the future of Ayurvedic herb authentication. Start tracking your supply chain today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 btn-primary">
              Start Collection
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30 border-t border-border relative z-10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <LeafSway>
                <Leaf className="h-6 w-6 text-primary" />
              </LeafSway>
              <span className="text-xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
                AyurTrace
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 AyurTrace. Blockchain-powered botanical traceability.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
