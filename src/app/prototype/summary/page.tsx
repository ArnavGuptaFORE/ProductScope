'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import AppShell from '@/components/AppShell'
import StepHeader from '@/components/StepHeader'
import SummaryCard from '@/components/SummaryCard'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

// Import content
import personas from '@/content/personas.json'
import mockUser from '@/content/mockUser.json'
import copy from '@/content/copy.json'

export default function SummaryPage() {
  const router = useRouter()
  const { 
    personaId,
    budget,
    splits,
    nudges,
    resetDemo
  } = usePrototypeStore()
  const { success } = useToast()

  // Get user profile and persona info
  const userProfile = personaId 
    ? mockUser.profiles[personaId as keyof typeof mockUser.profiles] || mockUser.defaultProfile
    : mockUser.defaultProfile
  
  const persona = personas.personas.find(p => p.id === personaId)

  // Calculate summary data
  const budgetTotal = Object.values(budget).reduce((sum, amount) => sum + amount, 0)
  const remaining = userProfile.monthlyAllowance - budgetTotal
  const activeSplits = splits.length
  const nextDue = splits.length > 0 
    ? splits.sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())[0].due
    : null
  const lastAppliedNudge = nudges
    .filter(n => n.status === 'applied')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]

  const summaryData = {
    monthlyAllowance: userProfile.monthlyAllowance,
    budgetTotal,
    remaining,
    activeSplits,
    nextDue,
    lastNudge: lastAppliedNudge?.title || null,
    personaName: persona?.name
  }

  const handleExport = () => {
    success('Exported!', 'Your financial snapshot has been saved as PNG')
  }

  const handleRestart = () => {
    resetDemo()
    success('Demo Reset', 'Starting fresh! All data has been cleared.')
    router.push('/')
  }

  const handleExploreMore = () => {
    router.push('/prototype/onboarding')
  }

  return (
    <AppShell
      title="Summary"
      currentStep={6}
      totalSteps={6}
      showProgress={true}
      showBack={false}
    >
      <div className="max-w-2xl mx-auto">
        <StepHeader
          step={6}
          title={copy.summary.title}
          subtitle={copy.summary.subtitle}
          description={copy.summary.description}
        />
        
        <div className="px-4 py-6">
          <SummaryCard
            data={summaryData}
            onExport={handleExport}
            onRestart={handleRestart}
          />

          {/* Completion Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-6 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🎉</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Prototype Complete!
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              You've experienced the core ProductScope user journey. In a real app, this would connect to 
              live banking data, send actual payment reminders, and provide ongoing financial guidance.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExploreMore}
                className="py-3 px-4 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Try Different Persona
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/')}
                className="py-3 px-4 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 transition-colors"
              >
                Back to Home
              </motion.button>
            </div>
          </motion.div>

          {/* Key Features Demonstrated */}
          <div className="mt-8">
            <h3 className="font-semibold text-gray-900 mb-4">Features You Experienced</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">👤</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Persona-Based Setup</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Customized experience based on your student profile and financial goals
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">🏦</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Bank Integration</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Secure connection to your financial accounts for automatic tracking
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 text-sm">💰</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Smart Budgeting</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Adaptive budget recommendations based on your spending patterns
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 text-sm">💡</span>
                  </div>
                  <h4 className="font-medium text-gray-900">AI Nudges</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Personalized recommendations to improve your financial health
                </p>
              </motion.div>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-900 mb-2">Share Your Feedback</h4>
            <p className="text-sm text-gray-600 mb-3">
              Help us improve ProductScope by sharing your thoughts on this prototype experience.
            </p>
            <div className="flex gap-2">
              <button className="flex-1 py-2 px-3 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                👍 Great Experience
              </button>
              <button className="flex-1 py-2 px-3 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                💭 Share Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

