'use client'

import { ArrowLeft, Home } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

interface AppShellProps {
  children: React.ReactNode
  title?: string
  showBack?: boolean
  backHref?: string
  currentStep?: number
  totalSteps?: number
  showProgress?: boolean
  bottomAction?: React.ReactNode
}

export default function AppShell({
  children,
  title,
  showBack = true,
  backHref,
  currentStep,
  totalSteps = 6,
  showProgress = true,
  bottomAction
}: AppShellProps) {
  const router = useRouter()

  const handleBack = () => {
    if (backHref) {
      router.push(backHref)
    } else {
      router.back()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button
              onClick={handleBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
          ) : (
            <Link
              href="/"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Go to home"
            >
              <Home className="w-5 h-5 text-gray-600" />
            </Link>
          )}
          
          <div>
            <h1 className="font-semibold text-gray-900 text-lg">
              {title || 'ProductScope'}
            </h1>
            {showProgress && currentStep && (
              <p className="text-sm text-gray-500">
                Step {currentStep} of {totalSteps}
              </p>
            )}
          </div>
        </div>

        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent"
        >
          PS
        </Link>
      </header>

      {/* Progress Bar */}
      {showProgress && currentStep && (
        <div className="bg-white border-b border-gray-200">
          <div className="px-4 py-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-slate-900 to-teal-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
              <span className="text-xs font-medium text-gray-600">
                {Math.round((currentStep / totalSteps) * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>

      {/* Bottom Action Bar */}
      {bottomAction && (
        <div className="bg-white border-t border-gray-200 p-4 sticky bottom-0">
          <div className="max-w-sm mx-auto">
            {bottomAction}
          </div>
        </div>
      )}
    </div>
  )
}

