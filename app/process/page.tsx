"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Leaf, Sun, Settings, Package, FlaskConical, CheckCircle, Droplets, Scale } from "lucide-react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "react-i18next"

const processingSteps = [
  { id: "drying", name: "Drying", icon: Sun, description: "Traditional sun-drying process" },
  { id: "grinding", name: "Grinding", icon: Settings, description: "Mechanical processing" },
  { id: "storage", name: "Storage", icon: Package, description: "Proper storage conditions" },
  { id: "lab", name: "Lab Testing", icon: FlaskConical, description: "Quality verification" },
]

export default function ProcessPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useTranslation()

  const handleStepComplete = async (stepId: string) => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setCompletedSteps((prev) => [...prev, stepId])
    if (currentStep < processingSteps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
    setIsSubmitting(false)
  }

  const progressPercentage = (completedSteps.length / processingSteps.length) * 100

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
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-playfair)]">
              {t('process.title')}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              {t('process.subtitle')}
            </p>

            {/* Progress Overview */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{t('process.progressTitle')}</CardTitle>
                    <CardDescription>{t('process.progressBatch', { id: 'ASH-2024-001' })}</CardDescription>
                  </div>
                  <Badge variant="secondary" className="font-mono">
                    0x7a8f...3d2e
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>{t('process.progress')}</span>
                    <span>
                      {t('process.stepsCompleted', { done: completedSteps.length, total: processingSteps.length })}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    {processingSteps.map((step, index) => {
                      const Icon = step.icon
                      const isCompleted = completedSteps.includes(step.id)
                      const isCurrent = index === currentStep

                      return (
                        <div
                          key={step.id}
                          className={`flex flex-col items-center p-3 rounded-lg border ${
                            isCompleted
                              ? "bg-primary/10 border-primary text-primary"
                              : isCurrent
                                ? "bg-accent/10 border-accent text-accent-foreground"
                                : "bg-muted border-border text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-6 w-6 mb-2" />
                          <span className="text-sm font-medium text-center">{t(`process.steps.${step.id}`)}</span>
                          {isCompleted && <CheckCircle className="h-4 w-4 mt-1" />}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Processing Steps */}
          <Tabs value={processingSteps[currentStep]?.id} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              {processingSteps.map((step, index) => {
                const isCompleted = completedSteps.includes(step.id)
                const isCurrent = index === currentStep

                return (
                  <TabsTrigger
                    key={step.id}
                    value={step.id}
                    disabled={index > currentStep}
                    className={
                      isCompleted ? "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" : ""
                    }
                  >
                    {step.name}
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {/* Drying Step */}
            <TabsContent value="drying" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sun className="h-5 w-5 text-primary" />
                    {t('process.dryingTitle')}
                  </CardTitle>
                  <CardDescription>{t('process.dryingDesc')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="drying-method">{t('process.fields.dryingMethod')}</Label>
                        <Select defaultValue="sun-drying">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sun-drying">Sun Drying</SelectItem>
                            <SelectItem value="shade-drying">Shade Drying</SelectItem>
                            <SelectItem value="mechanical">Mechanical Drying</SelectItem>
                            <SelectItem value="freeze-drying">Freeze Drying</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="drying-duration">{t('process.fields.durationHours')}</Label>
                        <Input
                          id="drying-duration"
                          type="number"
                          defaultValue="72"
                          placeholder="Enter drying duration"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="temperature">{t('process.fields.avgTemp')}</Label>
                        <Input id="temperature" type="number" defaultValue="35" placeholder="Temperature" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="humidity">{t('process.fields.humidity')}</Label>
                        <Input id="humidity" type="number" defaultValue="45" placeholder="Humidity level" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="initial-moisture">{t('process.fields.initialMoisture')}</Label>
                        <Input
                          id="initial-moisture"
                          type="number"
                          defaultValue="65"
                          placeholder="Initial moisture content"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="final-moisture">{t('process.fields.finalMoisture')}</Label>
                        <Input
                          id="final-moisture"
                          type="number"
                          defaultValue="8"
                          placeholder="Final moisture content"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="drying-notes">{t('process.fields.notes')}</Label>
                    <Textarea
                      id="drying-notes"
                      placeholder="Notes about the drying process..."
                      defaultValue="Herbs spread evenly on clean bamboo mats. Turned every 6 hours to ensure uniform drying. Weather conditions were optimal with consistent sunshine."
                      rows={3}
                    />
                  </div>

                  <Button
                    onClick={() => handleStepComplete("drying")}
                    disabled={isSubmitting || completedSteps.includes("drying")}
                    className="w-full"
                  >
                    {isSubmitting
                      ? t('process.buttons.recording')
                      : completedSteps.includes('drying')
                        ? t('process.buttons.stepCompleted')
                        : t('process.buttons.completeDrying')}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Grinding Step */}
            <TabsContent value="grinding" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    {t('process.grindingTitle')}
                  </CardTitle>
                  <CardDescription>{t('process.grindingDesc')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="grinding-method">{t('process.fields.grindingMethod')}</Label>
                        <Select defaultValue="hammer-mill">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hammer-mill">Hammer Mill</SelectItem>
                            <SelectItem value="ball-mill">Ball Mill</SelectItem>
                            <SelectItem value="pin-mill">Pin Mill</SelectItem>
                            <SelectItem value="traditional">Traditional Stone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="mesh-size">{t('process.fields.meshSize')}</Label>
                        <Select defaultValue="40-mesh">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="20-mesh">20 Mesh (Coarse)</SelectItem>
                            <SelectItem value="40-mesh">40 Mesh (Medium)</SelectItem>
                            <SelectItem value="60-mesh">60 Mesh (Fine)</SelectItem>
                            <SelectItem value="80-mesh">80 Mesh (Very Fine)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="processing-time">{t('process.fields.processingTime')}</Label>
                        <Input id="processing-time" type="number" defaultValue="45" placeholder="Processing duration" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="input-weight">{t('process.fields.inputWeight')}</Label>
                        <Input
                          id="input-weight"
                          type="number"
                          defaultValue="20"
                          placeholder="Weight before processing"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="output-weight">{t('process.fields.outputWeight')}</Label>
                        <Input
                          id="output-weight"
                          type="number"
                          defaultValue="19.2"
                          placeholder="Weight after processing"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="yield">{t('process.fields.yield')}</Label>
                        <Input id="yield" type="number" defaultValue="96" placeholder="Processing yield" disabled />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grinding-notes">{t('process.fields.notes')}</Label>
                    <Textarea
                      id="grinding-notes"
                      placeholder="Notes about the grinding process..."
                      defaultValue="Grinding performed at controlled temperature to prevent heat damage. Material passed through sieve to ensure uniform particle size. No foreign matter detected."
                      rows={3}
                    />
                  </div>

                  <Button
                    onClick={() => handleStepComplete("grinding")}
                    disabled={isSubmitting || completedSteps.includes("grinding") || !completedSteps.includes("drying")}
                    className="w-full"
                  >
                    {isSubmitting
                      ? t('process.buttons.recording')
                      : completedSteps.includes('grinding') || !completedSteps.includes('drying')
                        ? t('process.buttons.stepCompleted')
                        : t('process.buttons.completeGrinding')}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Completion Message */}
          {completedSteps.length === processingSteps.length && (
            <Card className="border-primary bg-primary/5">
              <CardContent className="pt-6">
                <div className="text-center">
                  <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">{t('process.completion.title')}</h3>
                  <p className="text-muted-foreground mb-4">{t('process.completion.desc')}</p>
                  <Button asChild>
                    <Link href="/qr-portal">{t('process.buttons.continueQR')}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
