'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import AppShell from '@/components/AppShell'
import StepHeader from '@/components/StepHeader'
import SplitEditor from '@/components/SplitEditor'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

// Import content
import copy from '@/content/copy.json'

export default function SplitPage() {
  const router = useRouter()
  const { addSplit } = usePrototypeStore()
  const { success } = useToast()

  const handleSaveSplit = (splitData: {
    name: string
    amount: number
    due: string
    members: string[]
    shares: Record<string, number>
  }) => {
    try {
      addSplit(splitData)
      success('Split Created!', 'Your bill has been split and shared with members')
      
      // Simulate copying UPI request
      setTimeout(() => {
        success('UPI Request Ready', 'Payment request has been copied to clipboard')
      }, 1000)
      
      setTimeout(() => {
        router.push('/prototype/budget')
      }, 2000)
    } catch (error) {
      console.error('Failed to create split:', error)
    }
  }

  const handleContinue = () => {
    router.push('/prototype/budget')
  }

  return (
    <AppShell
      title="Split Bills"
      currentStep={3}
      totalSteps={6}
      showProgress={true}
      bottomAction={
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          className="w-full py-3 px-4 text-gray-600 font-medium border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
        >
          Skip for Now
        </motion.button>
      }
    >
      <div className="max-w-2xl mx-auto">
        <StepHeader
          step={3}
          title={copy.split.title}
          subtitle={copy.split.subtitle}
          description={copy.split.description}
        />
        
        <div className="px-4 py-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <SplitEditor
              onSave={handleSaveSplit}
              suggestions={copy.split.suggestions}
            />
          </div>

          {/* Example Split Cards */}
          <div className="mt-8">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Splits</h3>
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">Electricity Bill</h4>
                  <span className="text-sm font-medium text-green-600">Paid</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Split with 3 people</span>
                  <span>₹450 each</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">Grocery Shopping</h4>
                  <span className="text-sm font-medium text-yellow-600">Pending</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Split with 2 people</span>
                  <span>₹320 each</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-8 p-4 bg-teal-50 border border-teal-200 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 text-teal-600 mt-0.5">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-teal-900 mb-1">Pro Tip</h4>
                <p className="text-sm text-teal-800 leading-relaxed">
                  Set up recurring splits for monthly expenses like rent and utilities to save time and ensure everyone pays on time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

