'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import AppShell from '@/components/AppShell'
import StepHeader from '@/components/StepHeader'
import BudgetRow from '@/components/BudgetRow'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

// Import content
import categories from '@/content/categories.json'
import mockUser from '@/content/mockUser.json'
import copy from '@/content/copy.json'

export default function BudgetPage() {
  const router = useRouter()
  const { 
    personaId, 
    budget, 
    setBudget, 
    updateBudgetCategory 
  } = usePrototypeStore()
  const { success, error } = useToast()

  const [localBudget, setLocalBudget] = useState<Record<string, number>>({})

  // Get user profile based on persona
  const userProfile = personaId 
    ? mockUser.profiles[personaId as keyof typeof mockUser.profiles] || mockUser.defaultProfile
    : mockUser.defaultProfile

  // Initialize budget with defaults
  useEffect(() => {
    if (Object.keys(budget).length === 0 && personaId) {
      const defaultBudget: Record<string, number> = {}
      categories.categories.forEach(category => {
        const defaultAmount = category.defaultBudgetByPersona[personaId as keyof typeof category.defaultBudgetByPersona] || 1000
        defaultBudget[category.id] = defaultAmount
      })
      setLocalBudget(defaultBudget)
    } else {
      setLocalBudget(budget)
    }
  }, [budget, personaId])

  const handleBudgetChange = (categoryId: string, amount: number) => {
    setLocalBudget(prev => ({
      ...prev,
      [categoryId]: amount
    }))
  }

  const getTotalBudget = () => {
    return Object.values(localBudget).reduce((sum, amount) => sum + amount, 0)
  }

  const getRemainingAllowance = () => {
    return userProfile.monthlyAllowance - getTotalBudget()
  }

  const isOverBudget = () => {
    return getTotalBudget() > userProfile.monthlyAllowance
  }

  const handleLockBudget = () => {
    if (isOverBudget()) {
      error('Budget Exceeded', 'Total budget cannot exceed your monthly allowance')
      return
    }

    setBudget(localBudget)
    success('Budget Saved!', 'Your monthly budget has been locked and saved')
    
    setTimeout(() => {
      router.push('/prototype/nudges')
    }, 1500)
  }

  const handleSkip = () => {
    router.push('/prototype/nudges')
  }

  return (
    <AppShell
      title="Set Budget"
      currentStep={4}
      totalSteps={6}
      showProgress={true}
      bottomAction={
        <div className="space-y-3">
          {/* Budget Summary */}
          <div className={`p-4 rounded-xl border-2 ${
            isOverBudget() 
              ? 'border-red-200 bg-red-50' 
              : 'border-green-200 bg-green-50'
          }`}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-gray-900">Total Budget</span>
              <span className="text-xl font-bold text-gray-900">
                ₹{getTotalBudget().toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Monthly Allowance</span>
              <span className="text-gray-600">₹{userProfile.monthlyAllowance.toLocaleString()}</span>
            </div>
            <div className={`flex justify-between items-center text-sm font-medium ${
              isOverBudget() ? 'text-red-600' : 'text-green-600'
            }`}>
              <span>{isOverBudget() ? 'Over budget by' : 'Remaining'}</span>
              <span>₹{Math.abs(getRemainingAllowance()).toLocaleString()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSkip}
              className="py-3 px-4 text-gray-600 font-medium border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Skip for Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLockBudget}
              disabled={isOverBudget()}
              className={`py-3 px-4 font-semibold rounded-xl transition-colors ${
                isOverBudget()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              Lock Budget
            </motion.button>
          </div>
        </div>
      }
    >
      <div className="max-w-2xl mx-auto">
        <StepHeader
          step={4}
          title={copy.budget.title}
          subtitle={copy.budget.subtitle}
          description={copy.budget.description}
        />
        
        <div className="px-4 py-6 space-y-4">
          {categories.categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <BudgetRow
                category={category}
                value={localBudget[category.id] || 0}
                max={userProfile.monthlyAllowance}
                onChange={(value) => handleBudgetChange(category.id, value)}
              />
            </motion.div>
          ))}

          {/* Budget Tips */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 text-blue-600 mt-0.5">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-1">Budgeting Tips</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings</li>
                  <li>• Keep 10-15% buffer for unexpected expenses</li>
                  <li>• Review and adjust your budget monthly</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

