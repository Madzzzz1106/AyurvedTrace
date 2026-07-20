"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { MobileNav } from "@/components/mobile-nav"
import { RealtimeDashboard } from "@/components/dashboard/realtime-dashboard"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"
import {
  Leaf,
  BarChart3,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Search,
  Filter,
  Download,
  Eye,
} from "lucide-react"
import Link from "next/link"
import { CollectionCard } from "@/components/collection-card"
// import { useAuth } from "@/lib/auth"

const mockBatches = [
  {
    id: "ASH-2024-001",
    herbName: "Ashwagandha",
    scientificName: "Withania somnifera",
    quantity: 19.2,
    grade: "Premium A+",
    location: "Rajasthan, India",
    collectorName: "Rajesh Kumar",
    collectionDate: "March 15, 2024",
    blockchainId: "0x7a8f2b1c9d4e6f3a5b8c1d2e3f4a5b6c7d8e9f0a1b2c3d4e",
    status: "Processing Complete",
    progress: 100,
  },
  {
    id: "TUR-2024-002",
    herbName: "Turmeric",
    scientificName: "Curcuma longa",
    quantity: 35.5,
    grade: "Grade A",
    location: "Kerala, India",
    collectorName: "Priya Nair",
    collectionDate: "March 18, 2024",
    blockchainId: "0x9b2f3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f",
    status: "Lab Testing",
    progress: 75,
  },
  {
    id: "BRA-2024-003",
    herbName: "Brahmi",
    scientificName: "Bacopa monnieri",
    quantity: 12.8,
    grade: "Premium A+",
    location: "Tamil Nadu, India",
    collectorName: "Suresh Patel",
    collectionDate: "March 20, 2024",
    blockchainId: "0x1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b",
    status: "Storage",
    progress: 50,
  },
  {
    id: "NEE-2024-004",
    herbName: "Neem",
    scientificName: "Azadirachta indica",
    quantity: 28.3,
    grade: "Grade A",
    location: "Gujarat, India",
    collectorName: "Amit Shah",
    collectionDate: "March 22, 2024",
    blockchainId: "0x2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c",
    status: "Drying",
    progress: 25,
  },
]

const mockEvents = [
  {
    id: 1,
    type: "Collection",
    batch: "ASH-2024-001",
    description: "Ashwagandha collection completed",
    timestamp: "2024-03-15 08:30:00",
    location: "Rajasthan, India",
    status: "success",
  },
  {
    id: 2,
    type: "Processing",
    batch: "ASH-2024-001",
    description: "Drying process initiated",
    timestamp: "2024-03-15 14:00:00",
    location: "Processing Facility A",
    status: "success",
  },
  {
    id: 3,
    type: "Lab Test",
    batch: "TUR-2024-002",
    description: "Quality testing in progress",
    timestamp: "2024-03-20 10:15:00",
    location: "Quality Lab B",
    status: "pending",
  },
  {
    id: 4,
    type: "Alert",
    batch: "BRA-2024-003",
    description: "Moisture level requires attention",
    timestamp: "2024-03-21 16:45:00",
    location: "Storage Facility C",
    status: "warning",
  },
]

export default function DashboardPage() {
  // const { user, isAuthenticated } = useAuth()
  const user = null // Mock user for now
  const isAuthenticated = true // Mock authentication for now
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const { t } = useTranslation()

  const filteredBatches = mockBatches.filter((batch) => {
    const matchesSearch =
      batch.herbName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || batch.status.toLowerCase().includes(statusFilter.toLowerCase())
    return matchesSearch && matchesStatus
  })

  const stats = {
    totalBatches: mockBatches.length,
    activeBatches: mockBatches.filter((b) => b.progress < 100).length,
    completedBatches: mockBatches.filter((b) => b.progress === 100).length,
    totalQuantity: mockBatches.reduce((sum, b) => sum + b.quantity, 0),
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>Please log in to access the dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/">Go to Home</Link>
            </Button>
          </CardContent>
        </Card>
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
                <Link href="/">{t('nav.home', 'Home')}</Link>
              </Button>
              <Button asChild>
                <Link href="/collect">New Collection</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
              </Button>
            </div>
            {/* Mobile Navigation */}
            <MobileNav />
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <RealtimeDashboard />
      </div>
    </div>
  )
}
