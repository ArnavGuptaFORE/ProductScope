'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'

export default function PrototypePage() {
  const router = useRouter()
  const { onboardingCompleted, isLoaded } = usePrototypeStore()

  useEffect(() => {
    if (isLoaded) {
      if (!onboardingCompleted) {
        router.push('/prototype/onboarding')
      } else {
        router.push('/prototype/connect')
      }
    }
  }, [onboardingCompleted, isLoaded, router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Loading prototype...</p>
      </div>
    </div>
  )
}