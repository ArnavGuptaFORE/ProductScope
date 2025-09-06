'use client'

import { motion } from 'framer-motion'
import { Download, RotateCcw, TrendingUp, TrendingDown, Calendar, Users } from 'lucide-react'
import html2canvas from 'html2canvas'
import { useRef } from 'react'

interface SummaryCardProps {
  data: {
    monthlyAllowance: number
    budgetTotal: number
    remaining: number
    activeSplits: number
    nextDue: string | null
    lastNudge: string | null
    personaName?: string
  }
  onExport: () => void
  onRestart: () => void
}

export default function SummaryCard({ data, onExport, onRestart }: SummaryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleExportPNG = async () => {
    if (!cardRef.current) return

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true
      })
      
      const link = document.createElement('a')
      link.download = `productscope-summary-${new Date().toISOString().split('T')[0]}.png`
      link.href = canvas.toDataURL()
      link.click()
      
      onExport()
    } catch (error) {
      console.error('Failed to export PNG:', error)
    }
  }

  const spentPercentage = data.monthlyAllowance > 0 
    ? ((data.monthlyAllowance - data.remaining) / data.monthlyAllowance) * 100 
    : 0

  const isOverBudget = data.remaining < 0

  return (
    <div className="space-y-6">
      {/* Main Summary Card */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200"
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-900 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-white font-bold text-xl">PS</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Financial Snapshot</h2>
          {data.personaName && (
            <p className="text-gray-600">{data.personaName}</p>
          )}
          <p className="text-sm text-gray-500">
            {new Date().toLocaleDateString('en-IN', { 
              year: 'numeric', 
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              ₹{data.monthlyAllowance.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Monthly Allowance</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              ₹{data.budgetTotal.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Budget Total</div>
          </div>
        </div>

        {/* Remaining/Overspent */}
        <div className={`p-4 rounded-xl mb-6 ${
          isOverBudget ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
        }`}>
          <div className="flex items-center gap-2 mb-2">
            {isOverBudget ? (
              <TrendingDown className="w-5 h-5 text-red-600" />
            ) : (
              <TrendingUp className="w-5 h-5 text-green-600" />
            )}
            <span className={`font-semibold ${
              isOverBudget ? 'text-red-900' : 'text-green-900'
            }`}>
              {isOverBudget ? 'Over Budget' : 'Remaining'}
            </span>
          </div>
          <div className={`text-3xl font-bold ${
            isOverBudget ? 'text-red-600' : 'text-green-600'
          }`}>
            ₹{Math.abs(data.remaining).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {spentPercentage.toFixed(1)}% of allowance {isOverBudget ? 'exceeded' : 'used'}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Spending Progress</span>
            <span>{spentPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, spentPercentage)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-3 rounded-full ${
                isOverBudget 
                  ? 'bg-gradient-to-r from-red-500 to-red-600' 
                  : 'bg-gradient-to-r from-teal-500 to-teal-600'
              }`}
            />
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-lg font-bold text-blue-900">{data.activeSplits}</span>
            </div>
            <div className="text-xs text-blue-700">Active Splits</div>
          </div>
          
          <div className="p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Calendar className="w-4 h-4 text-purple-600" />
              <span className="text-lg font-bold text-purple-900">
                {data.nextDue ? new Date(data.nextDue).getDate() : '--'}
              </span>
            </div>
            <div className="text-xs text-purple-700">Next Due Date</div>
          </div>
        </div>

        {/* Last Applied Nudge */}
        {data.lastNudge && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="text-sm font-medium text-yellow-900 mb-1">
              Last Applied Nudge
            </div>
            <div className="text-xs text-yellow-700">
              {data.lastNudge}
            </div>
          </div>
        )}
      </motion.div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExportPNG}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 transition-colors"
        >
          <Download className="w-5 h-5" />
          Export PNG
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRestart}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-gray-600 text-white font-medium rounded-xl hover:bg-gray-700 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Restart Demo
        </motion.button>
      </div>
    </div>
  )
}

