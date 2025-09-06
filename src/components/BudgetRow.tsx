'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Category {
  id: string
  name: string
  icon: string
  description: string
}

interface BudgetRowProps {
  category: Category
  value: number
  max: number
  onChange: (value: number) => void
  disabled?: boolean
}

export default function BudgetRow({ 
  category, 
  value, 
  max, 
  onChange, 
  disabled = false 
}: BudgetRowProps) {
  const [localValue, setLocalValue] = useState(value)

  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const handleSliderChange = (newValue: number) => {
    setLocalValue(newValue)
    onChange(newValue)
  }

  const handleInputChange = (newValue: string) => {
    const numValue = Math.max(0, Math.min(max, parseInt(newValue) || 0))
    setLocalValue(numValue)
    onChange(numValue)
  }

  const percentage = max > 0 ? (localValue / max) * 100 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 bg-white rounded-xl border border-gray-200 ${
        disabled ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-2xl">{category.icon}</div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{category.name}</h3>
          <p className="text-sm text-gray-600">{category.description}</p>
        </div>
        <div className="text-right">
          <input
            type="number"
            value={localValue}
            onChange={(e) => handleInputChange(e.target.value)}
            disabled={disabled}
            className="w-20 px-2 py-1 text-lg font-bold text-gray-900 bg-transparent border-b border-gray-300 focus:border-teal-500 focus:outline-none text-right"
          />
          <div className="text-xs text-gray-500">₹ / month</div>
        </div>
      </div>

      {/* Slider */}
      <div className="space-y-2">
        <div className="relative">
          <input
            type="range"
            min="0"
            max={max}
            value={localValue}
            onChange={(e) => handleSliderChange(parseInt(e.target.value))}
            disabled={disabled}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #14b8a6 0%, #14b8a6 ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>₹0</span>
            <span>₹{max.toLocaleString()}</span>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">
            {percentage.toFixed(0)}% of max budget
          </span>
          <span className={`font-medium ${
            percentage > 90 ? 'text-red-600' : 
            percentage > 70 ? 'text-yellow-600' : 
            'text-green-600'
          }`}>
            ₹{(max - localValue).toLocaleString()} remaining
          </span>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #14b8a6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #14b8a6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider:disabled::-webkit-slider-thumb {
          background: #9ca3af;
        }

        .slider:disabled::-moz-range-thumb {
          background: #9ca3af;
        }
      `}</style>
    </motion.div>
  )
}

