import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { AppProvider } from '@/contexts/app.context'
import { Toaster } from 'sonner'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AppProvider>
      <Component {...pageProps} />
      <Toaster position="top-right" richColors />
    </AppProvider>
  )
}

