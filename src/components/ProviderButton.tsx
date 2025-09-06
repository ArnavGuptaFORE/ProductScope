'use client'

import { motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'

interface Provider {
  id: string
  name: string
  logo: string
  type: string
  description: string
}

interface ProviderButtonProps {
  provider: Provider
  isConnected?: boolean
  isConnecting?: boolean
  onClick: (provider: Provider) => void
  disabled?: boolean
}

export default function ProviderButton({
  provider,
  isConnected = false,
  isConnecting = false,
  onClick,
  disabled = false
}: ProviderButtonProps) {
  const handleClick = () => {
    if (!disabled && !isConnecting && !isConnected) {
      onClick(provider)
    }
  }

  return (
    <motion.button
      whileHover={!disabled && !isConnected ? { scale: 1.02 } : {}}
      whileTap={!disabled && !isConnected ? { scale: 0.98 } : {}}
      onClick={handleClick}
      disabled={disabled || isConnecting}
      className={`
        w-full p-4 rounded-xl border-2 transition-all duration-200 text-left
        ${isConnected 
          ? 'border-green-500 bg-green-50' 
          : isConnecting
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-200 bg-white hover:border-teal-300 hover:bg-teal-50'
        }
        ${disabled && !isConnected ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <div className="flex items-center gap-4">
        <div className="text-3xl">
          {provider.logo}
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">
            {provider.name}
          </h3>
          <p className="text-sm text-gray-600">
            {provider.description}
          </p>
        </div>
        
        <div className="flex-shrink-0">
          {isConnecting ? (
            <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
          ) : isConnected ? (
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5 text-white" />
            </div>
          ) : (
            <div className="w-8 h-8 border-2 border-gray-300 rounded-full" />
          )}
        </div>
      </div>
    </motion.button>
  )
}

