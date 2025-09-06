'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Users, Calculator } from 'lucide-react'

interface SplitEditorProps {
  onSave: (split: {
    name: string
    amount: number
    due: string
    members: string[]
    shares: Record<string, number>
  }) => void
  suggestions?: string[]
}

export default function SplitEditor({ onSave, suggestions = [] }: SplitEditorProps) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [due, setDue] = useState('')
  const [members, setMembers] = useState<string[]>([])
  const [shareType, setShareType] = useState<'equal' | 'custom'>('equal')
  const [customShares, setCustomShares] = useState<Record<string, number>>({})
  const [newMember, setNewMember] = useState('')

  const addMember = (memberName: string) => {
    if (memberName.trim() && !members.includes(memberName.trim())) {
      const trimmedName = memberName.trim()
      setMembers(prev => [...prev, trimmedName])
      if (shareType === 'equal') {
        calculateEqualShares([...members, trimmedName])
      }
      setNewMember('')
    }
  }

  const removeMember = (memberName: string) => {
    setMembers(prev => {
      const updated = prev.filter(m => m !== memberName)
      if (shareType === 'equal') {
        calculateEqualShares(updated)
      }
      return updated
    })
    setCustomShares(prev => {
      const updated = { ...prev }
      delete updated[memberName]
      return updated
    })
  }

  const calculateEqualShares = (membersList: string[]) => {
    const totalAmount = parseFloat(amount) || 0
    const totalMembers = membersList.length + 1 // +1 for current user
    const sharePerPerson = totalMembers > 0 ? totalAmount / totalMembers : 0
    
    const shares: Record<string, number> = { 'You': sharePerPerson }
    membersList.forEach(member => {
      shares[member] = sharePerPerson
    })
    
    setCustomShares(shares)
  }

  const handleShareTypeChange = (type: 'equal' | 'custom') => {
    setShareType(type)
    if (type === 'equal') {
      calculateEqualShares(members)
    }
  }

  const updateCustomShare = (member: string, share: number) => {
    setCustomShares(prev => ({
      ...prev,
      [member]: share
    }))
  }

  const getTotalShares = () => {
    return Object.values(customShares).reduce((sum, share) => sum + share, 0)
  }

  const handleSave = () => {
    if (!name.trim() || !amount || members.length === 0) return

    const totalAmount = parseFloat(amount)
    let finalShares = customShares

    if (shareType === 'equal') {
      calculateEqualShares(members)
      finalShares = customShares
    }

    onSave({
      name: name.trim(),
      amount: totalAmount,
      due,
      members,
      shares: finalShares
    })
  }

  const isValid = name.trim() && amount && members.length > 0 && due

  return (
    <div className="space-y-6">
      {/* Bill Details */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bill Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Electricity Bill, Grocery Shopping"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total Amount (₹)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value)
              if (shareType === 'equal') {
                setTimeout(() => calculateEqualShares(members), 0)
              }
            }}
            placeholder="Enter amount"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Due Date
          </label>
          <input
            type="date"
            value={due}
            onChange={(e) => setDue(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Members */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Split With
        </label>
        
        <div className="space-y-3">
          {/* Add Member Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newMember}
              onChange={(e) => setNewMember(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addMember(newMember)}
              placeholder="Add roommate or friend"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            <button
              onClick={() => addMember(newMember)}
              className="px-4 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Suggestions */}
          {suggestions.length > 0 && newMember === '' && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map(suggestion => (
                <button
                  key={suggestion}
                  onClick={() => addMember(suggestion)}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-teal-100 hover:text-teal-700 transition-colors"
                >
                  + {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Current Members */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-3 bg-teal-50 rounded-xl">
              <Users className="w-4 h-4 text-teal-600" />
              <span className="font-medium text-teal-900">You</span>
              <span className="ml-auto text-sm text-teal-700">
                ₹{(customShares['You'] || 0).toFixed(0)}
              </span>
            </div>
            
            <AnimatePresence>
              {members.map(member => (
                <motion.div
                  key={member}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 p-3 bg-white border border-gray-200 rounded-xl"
                >
                  <Users className="w-4 h-4 text-gray-600" />
                  <span className="font-medium text-gray-900">{member}</span>
                  <span className="ml-auto text-sm text-gray-700">
                    ₹{(customShares[member] || 0).toFixed(0)}
                  </span>
                  <button
                    onClick={() => removeMember(member)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Share Type */}
      {members.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            How to split?
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => handleShareTypeChange('equal')}
              className={`flex-1 py-3 px-4 rounded-xl border-2 transition-colors ${
                shareType === 'equal'
                  ? 'border-teal-500 bg-teal-50 text-teal-700'
                  : 'border-gray-200 text-gray-700 hover:border-teal-300'
              }`}
            >
              <Calculator className="w-4 h-4 mx-auto mb-1" />
              <span className="text-sm font-medium">Equal shares</span>
            </button>
            <button
              onClick={() => handleShareTypeChange('custom')}
              className={`flex-1 py-3 px-4 rounded-xl border-2 transition-colors ${
                shareType === 'custom'
                  ? 'border-teal-500 bg-teal-50 text-teal-700'
                  : 'border-gray-200 text-gray-700 hover:border-teal-300'
              }`}
            >
              <Users className="w-4 h-4 mx-auto mb-1" />
              <span className="text-sm font-medium">Custom shares</span>
            </button>
          </div>
        </div>
      )}

      {/* Custom Shares Editor */}
      {shareType === 'custom' && members.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Adjust shares</h4>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-16 text-sm font-medium text-gray-700">You</span>
              <input
                type="number"
                value={customShares['You'] || 0}
                onChange={(e) => updateCustomShare('You', parseFloat(e.target.value) || 0)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            
            {members.map(member => (
              <div key={member} className="flex items-center gap-2">
                <span className="w-16 text-sm font-medium text-gray-700 truncate">
                  {member}
                </span>
                <input
                  type="number"
                  value={customShares[member] || 0}
                  onChange={(e) => updateCustomShare(member, parseFloat(e.target.value) || 0)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            ))}
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Total:</span>
            <span className={`text-sm font-bold ${
              Math.abs(getTotalShares() - parseFloat(amount || '0')) < 0.01
                ? 'text-green-600'
                : 'text-red-600'
            }`}>
              ₹{getTotalShares().toFixed(2)} / ₹{amount || '0'}
            </span>
          </div>
        </div>
      )}

      {/* Save Button */}
      <button
        onClick={handleSave}
        disabled={!isValid}
        className={`w-full py-4 rounded-xl font-medium transition-colors ${
          isValid
            ? 'bg-teal-600 text-white hover:bg-teal-700'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        Create Split
      </button>
    </div>
  )
}

