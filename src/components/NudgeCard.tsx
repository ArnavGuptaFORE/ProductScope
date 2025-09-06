'use client'

import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp, Target, Clock, CheckCircle, X } from 'lucide-react'

interface NudgeCardProps {
  nudge: {
    id: string
    title: string
    description: string
    actionType: 'reduce_budget' | 'increase_savings' | 'optimize_spending'
    delta: number
    category?: string
    status: 'new' | 'applied' | 'snoozed' | 'dismissed'
  }
  onApply: (id: string) => void
  onSnooze: (id: string) => void
  onDismiss: (id: string) => void
}

export default function NudgeCard({ nudge, onApply, onSnooze, onDismiss }: NudgeCardProps) {
  const getIcon = () => {
    switch (nudge.actionType) {
      case 'reduce_budget':
        return <TrendingDown className="w-5 h-5" />
      case 'increase_savings':
        return <TrendingUp className="w-5 h-5" />
      case 'optimize_spending':
        return <Target className="w-5 h-5" />
      default:
        return <Target className="w-5 h-5" />
    }
  }

  const getColorScheme = () => {
    switch (nudge.actionType) {
      case 'reduce_budget':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          icon: 'text-red-600',
          button: 'bg-red-600 hover:bg-red-700'
        }
      case 'increase_savings':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          icon: 'text-green-600',
          button: 'bg-green-600 hover:bg-green-700'
        }
      case 'optimize_spending':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          icon: 'text-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700'
        }
    }
  }

  const colors = getColorScheme()

  if (nudge.status === 'applied') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-4 bg-green-50 border border-green-200 rounded-xl"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-green-900 mb-1">{nudge.title}</h3>
            <p className="text-sm text-green-700">Applied successfully!</p>
          </div>
        </div>
      </motion.div>
    )
  }

  if (nudge.status === 'dismissed') {
    return null
  }

  if (nudge.status === 'snoozed') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-4 bg-gray-50 border border-gray-200 rounded-xl opacity-75"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 bg-gray-100 rounded-lg">
            <Clock className="w-5 h-5 text-gray-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-700 mb-1">{nudge.title}</h3>
            <p className="text-sm text-gray-600">Snoozed until next week</p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={`p-4 ${colors.bg} border ${colors.border} rounded-xl`}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className={`p-2 bg-white rounded-lg ${colors.icon}`}>
          {getIcon()}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{nudge.title}</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            {nudge.description}
          </p>
          {nudge.delta > 0 && (
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-white rounded-full text-xs font-medium text-gray-700">
              {nudge.actionType === 'reduce_budget' ? '- ' : '+ '}
              ₹{nudge.delta}
              {nudge.category && ` from ${nudge.category}`}
            </div>
          )}
        </div>
        <button
          onClick={() => onDismiss(nudge.id)}
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-white rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onApply(nudge.id)}
          className={`flex-1 py-2 px-4 text-white text-sm font-medium rounded-lg transition-colors ${colors.button}`}
        >
          Apply
        </button>
        <button
          onClick={() => onSnooze(nudge.id)}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Snooze
        </button>
      </div>
    </motion.div>
  )
}

