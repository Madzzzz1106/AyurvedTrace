'use client'

import { useEffect } from 'react'
import '../lib/i18n'
import '../lib/i18n-extend'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize i18n on client side
    import('../lib/i18n')
    import('../lib/i18n-extend')
  }, [])

  return <>{children}</>
}