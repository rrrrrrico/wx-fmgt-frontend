'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { LOCAL_STORAGE_KEYS } from '@/configs/constants'

type Locale = 'en' | 'zh-cn' | 'zh-hk'

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string, params?: Record<string, any>) => string
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [locale, setLocaleState] = useState<Locale>((router.locale || 'en') as Locale)

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem(LOCAL_STORAGE_KEYS.LOCALE, newLocale)
    router.push(router.pathname, router.asPath, { locale: newLocale })
  }

  useEffect(() => {
    const savedLocale = localStorage.getItem(LOCAL_STORAGE_KEYS.LOCALE) as Locale
    if (savedLocale && savedLocale !== locale) {
      setLocaleState(savedLocale)
    }
  }, [])

  const t = (key: string, params?: Record<string, any>) => {
    // Simple translation function - will be replaced by next-translate
    return key
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}

