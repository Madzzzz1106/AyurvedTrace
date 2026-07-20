'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Leaf, Mail, Lock, User, Phone, Wallet } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { LanguageSelector } from '@/components/language-selector'
import { useTranslation } from 'react-i18next'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login, register, connectWallet, isAuthenticated } = useAuth()
  const router = useRouter()
  const { t } = useTranslation()

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const result = await login(email, password)
      if (result.success) {
        toast.success('Login successful!')
        router.push('/dashboard')
      } else {
        toast.error('Login failed. Please try again.')
      }
    } catch (error) {
      toast.error('An error occurred during login')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const result = await register({
        email,
        password,
        name,
        phone,
        role: 'collector' as const
      })
      if (result.success) {
        toast.success('Registration successful!')
        router.push('/dashboard')
      } else {
        toast.error('Registration failed. Please try again.')
      }
    } catch (error) {
      toast.error('An error occurred during registration')
    } finally {
      setIsLoading(false)
    }
  }

  const handleWalletLogin = async () => {
    setIsLoading(true)
    
    try {
      const result = await connectWallet()
      if (result.success) {
        toast.success('Wallet connected successfully!')
        router.push('/dashboard')
      } else {
        toast.error('Failed to connect wallet')
      }
    } catch (error) {
      toast.error('An error occurred while connecting wallet')
    } finally {
      setIsLoading(false)
    }
  }

  if (isAuthenticated) {
    router.push('/dashboard')
    return null
  }

  return (
    <div className="min-h-screen bg-background p-4">
      {/* Header with Language Selector */}
      <div className="container mx-auto flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground font-[family-name:var(--font-playfair)]">AyurTrace</span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Button variant="outline" asChild>
            <Link href="/">{t('nav.backToHome', 'Back to Home')}</Link>
          </Button>
        </div>
      </div>
      <div className="w-full max-w-md mx-auto flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
                AyurTrace
              </span>
            </div>
            <p className="text-muted-foreground">{t('login.tagline')}</p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="login">{t('login.tabs.login')}</TabsTrigger>
              <TabsTrigger value="register">{t('login.tabs.register')}</TabsTrigger>
              <TabsTrigger value="wallet">{t('login.tabs.wallet')}</TabsTrigger>
            </TabsList>

            {/* Login */}
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    {t('login.loginTitle')}
                  </CardTitle>
                  <CardDescription>
                    {t('login.loginDesc')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('login.email')}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t('login.emailPlaceholder') || 'Enter your email'}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">{t('login.password')}</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder={t('login.passwordPlaceholder') || 'Enter your password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading ? t('login.signingIn') : t('login.signIn')}
                    </Button>
                  </form>
                  
                  <div className="mt-4 text-center text-sm text-muted-foreground">
                    <p>{t('login.demoCreds')}</p>
                    <p>admin@ayurtrace.com / admin123</p>
                    <p>collector@ayurtrace.com / collector123</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Register */}
            <TabsContent value="register">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    {t('login.registerTitle')}
                  </CardTitle>
                  <CardDescription>
                    {t('login.registerDesc')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('login.fullName')}</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder={t('login.fullNamePlaceholder') || 'Enter your full name'}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('login.email')}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t('login.emailPlaceholder') || 'Enter your email'}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('login.phone')}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder={t('login.phonePlaceholder') || 'Enter your phone number'}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">{t('login.password')}</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder={t('login.passwordPlaceholder') || 'Create a password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading ? t('login.creatingAccount') : t('login.createAccount')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Wallet Login */}
            <TabsContent value="wallet">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wallet className="h-5 w-5" />
                    {t('login.walletTitle')}
                  </CardTitle>
                  <CardDescription>
                    {t('login.walletDesc')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button 
                      onClick={handleWalletLogin} 
                      className="w-full" 
                      disabled={isLoading}
                      size="lg"
                    >
                      <Wallet className="mr-2 h-5 w-5" />
                      {isLoading ? t('login.connecting') : t('login.connectMetamask')}
                    </Button>
                    
                    <div className="text-center text-sm text-muted-foreground">
                      <p>{t('login.walletDesc')}</p>
                      <p className="mt-2 text-xs">MetaMask</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Spacer under content */}
          <div className="mt-6" />
        </div>
      </div>
    </div>
  )
}
