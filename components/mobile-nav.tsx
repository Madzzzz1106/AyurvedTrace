"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Leaf, QrCode, Package, Settings, BarChart3, Home } from "lucide-react"
import Link from "next/link"
import { LanguageSelector } from "@/components/language-selector"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/login", label: "Login", icon: Settings },
    { href: "/track", label: "Track Herbs", icon: QrCode },
    { href: "/collect", label: "Collection", icon: Package },
    { href: "/process", label: "Processing", icon: Settings },
    { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  ]

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <div className="flex items-center gap-2 mb-8">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold text-foreground font-[family-name:var(--font-playfair)]">AyurTrace</span>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-8 pt-8 border-t border-border space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Language</span>
            <LanguageSelector />
          </div>
          <Button className="w-full" onClick={() => setOpen(false)}>
            Get Started
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
