'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import AppShell from '@/components/AppShell'
import StepHeader from '@/components/StepHeader'
import NudgeCard from '@/components/NudgeCard'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

// Import content
import categories from '@/content/categories.json'
import transactions from '@/content/transactions.json'
import copy from '@/content/copy.json'

export default function NudgesPage() {
  const router = useRouter()
  const { 
    personaId,
    budget,
    nudges,
    addNudge,
    applyNudge,
    snoozeNudge,
    dismissNudge
  } = usePrototypeStore()
  const { success } = useToast()

  const [generatedNudges, setGeneratedNudges] = useState(false)

  const generateSmartNudges = () => {
    const smartNudges = []

    // Analyze spending patterns from transactions
    const spendingByCategory = transactions.transactions.reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount
      return acc
    }, {} as Record<string, number>)

    // Generate nudges based on overspending
    Object.entries(spendingByCategory).forEach(([categoryId, spent]) => {
      const budgetAmount = budget[categoryId] || 0
      const categoryName = categories.categories.find(c => c.id === categoryId)?.name || categoryId

      if (spent > budgetAmount * 0.8) { // If spent > 80% of budget
        smartNudges.push({
          title: `High ${categoryName} Spending Alert`,
          description: `You've spent ₹${spent} on ${categoryName.toLowerCase()} this month, which is ${Math.round((spent/budgetAmount) * 100)}% of your budget. Consider reducing spending by ₹${Math.round(spent - budgetAmount * 0.7)}.`,
          actionType: 'reduce_budget' as const,
          delta: Math.round(spent - budgetAmount * 0.7),
          category: categoryId,
          status: 'new' as const
        })
      }
    })

    // Generate savings nudges
    const totalBudget = Object.values(budget).reduce((sum, amount) => sum + amount, 0)
    if (totalBudget > 15000) { // If budget is high
      smartNudges.push({
        title: 'Increase Your Emergency Fund',
        description: 'You have room in your budget to save more. Consider setting aside an additional ₹2,000 monthly for your emergency fund.',
        actionType: 'increase_savings' as const,
        delta: 2000,
        status: 'new' as const
      })
    }

    // Generate optimization nudges
    smartNudges.push({
      title: 'Optimize Food Spending',
      description: 'You could save ₹800/month by cooking 2 more meals at home instead of ordering. This money could go towards your savings goal.',
      actionType: 'optimize_spending' as const,
      delta: 800,
      category: 'food',
      status: 'new' as const
    })

    // Add nudges to store
    smartNudges.forEach(nudge => {
      addNudge(nudge)
    })
  }

  // Generate smart nudges based on spending patterns and budget
  useEffect(() => {
    if (!generatedNudges && Object.keys(budget).length > 0) {
      generateSmartNudges()
      setGeneratedNudges(true)
    }
  }, [budget, generatedNudges, generateSmartNudges])

  const handleApplyNudge = (id: string) => {
    applyNudge(id)
    success('Applied!', 'Recommendation has been applied to your budget')
  }

  const handleSnoozeNudge = (id: string) => {
    snoozeNudge(id)
    success('Snoozed', 'We\'ll remind you about this next week')
  }

  const handleDismissNudge = (id: string) => {
    dismissNudge(id)
    success('Dismissed', 'This recommendation has been removed')
  }

  const handleContinue = () => {
    router.push('/prototype/summary')
  }

  const activeNudges = nudges.filter(n => n.status === 'new')
  const hasActiveNudges = activeNudges.length > 0

  return (
    <AppShell
      title="Smart Nudges"
      currentStep={5}
      totalSteps={6}
      showProgress={true}
      bottomAction={
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          className="w-full py-4 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors"
        >
          Continue to Summary
        </motion.button>
      }
    >
      <div className="max-w-2xl mx-auto">
        <StepHeader
          step={5}
          title={copy.nudges.title}
          subtitle={copy.nudges.subtitle}
          description={copy.nudges.description}
        />
        
        <div className="px-4 py-6">
          {hasActiveNudges ? (
            <div className="space-y-4">
              {activeNudges.map((nudge, index) => (
                <motion.div
                  key={nudge.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NudgeCard
                    nudge={nudge}
                    onApply={handleApplyNudge}
                    onSnooze={handleSnoozeNudge}
                    onDismiss={handleDismissNudge}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            /* No Active Nudges */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl border border-gray-200 p-8 text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                All Good! 🎉
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {copy.nudges.noNudges}
              </p>
            </motion.div>
          )}

          {/* Applied Nudges */}
          {nudges.filter(n => n.status === 'applied').length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold text-gray-900 mb-4">Recently Applied</h3>
              <div className="space-y-3">
                {nudges
                  .filter(n => n.status === 'applied')
                  .map((nudge, index) => (
                    <motion.div
                      key={nudge.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <NudgeCard
                        nudge={nudge}
                        onApply={handleApplyNudge}
                        onSnooze={handleSnoozeNudge}
                        onDismiss={handleDismissNudge}
                      />
                    </motion.div>
                  ))}
              </div>
            </div>
          )}

          {/* How Nudges Work */}
          <div className="mt-8 p-4 bg-purple-50 border border-purple-200 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 text-purple-600 mt-0.5">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-purple-900 mb-1">How Smart Nudges Work</h4>
                <p className="text-sm text-purple-800 leading-relaxed">
                  We analyze your spending patterns, budget allocation, and financial goals to provide personalized recommendations. 
                  Apply the ones that make sense for your situation, or snooze them for later consideration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
