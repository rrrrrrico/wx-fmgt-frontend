import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '@/contexts/auth.context'
import { PageLoader } from '@/components/Loader'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated, user } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
      // Redirect based on role
      if (user.role === 'driver') {
        router.push('/portal/dashboard')
      } else {
        router.push('/app/dashboard')
      }
    } else {
      router.push('/auth/admin/login')
    }
  }, [isAuthenticated, user, router])

  return <PageLoader />
}

