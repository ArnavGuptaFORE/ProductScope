'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

export default function HomePage() {
  const { resetDemo } = usePrototypeStore()
  const { success } = useToast()

  const handleResetDemo = () => {
    resetDemo()
    success('Demo Reset', 'All data has been cleared. Ready to start fresh!')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <div className="w-24 h-24 bg-gradient-to-br from-slate-900 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <span className="text-white font-bold text-3xl">PS</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            ProductScope
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Smart Fintech for Smart Students
          </p>
          <p className="text-gray-500 mb-12 max-w-sm mx-auto leading-relaxed">
            Experience the future of student finance through our interactive prototype
          </p>

          {/* CTAs */}
          <div className="space-y-4">
            <Link href="/prototype/onboarding">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 px-6 bg-gradient-to-r from-slate-900 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              >
                Start Prototype
              </motion.div>
            </Link>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleResetDemo}
              className="w-full py-3 px-6 text-gray-600 font-medium border-2 border-gray-300 rounded-xl hover:border-gray-400 hover:text-gray-700 transition-colors"
            >
              Reset Demo
            </motion.button>
          </div>

          {/* Footer */}
          <p className="text-xs text-gray-400 mt-12">
            A fast, mobile-first prototype showcasing core user flows
          </p>
        </motion.div>
      </div>
    </div>
  )
}
