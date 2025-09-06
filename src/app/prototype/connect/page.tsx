'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import AppShell from '@/components/AppShell'
import StepHeader from '@/components/StepHeader'
import ProviderButton from '@/components/ProviderButton'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

// Import content
import providers from '@/content/providers.json'
import copy from '@/content/copy.json'

interface Provider {
  id: string
  name: string
  logo: string
  type: string
  description: string
}

export default function ConnectPage() {
  const router = useRouter()
  const [connectingProvider, setConnectingProvider] = useState<string | null>(null)
  
  const { 
    connected, 
    provider, 
    accountId, 
    connectAccount, 
    disconnectAccount 
  } = usePrototypeStore()
  const { success, error } = useToast()

  const handleConnect = async (selectedProvider: Provider) => {
    if (connected) return

    setConnectingProvider(selectedProvider.id)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock successful connection
      const mockAccountId = `****${Math.floor(Math.random() * 9000) + 1000}`
      connectAccount(selectedProvider.id, mockAccountId)
      
      success('Connected Successfully!', `Your ${selectedProvider.name} account has been linked`)
    } catch (err) {
      error('Connection Failed', 'Please try again later')
    } finally {
      setConnectingProvider(null)
    }
  }

  const handleDisconnect = () => {
    disconnectAccount()
    success('Account Disconnected', 'You can connect a different account anytime')
  }

  const handleContinue = () => {
    router.push('/prototype/split')
  }

  return (
    <AppShell
      title="Connect Account"
      currentStep={2}
      totalSteps={6}
      showProgress={true}
      bottomAction={
        connected ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleContinue}
            className="w-full py-4 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-colors"
          >
            Continue
          </motion.button>
        ) : undefined
      }
    >
      <div className="max-w-2xl mx-auto">
        <StepHeader
          step={2}
          title={copy.connect.title}
          subtitle={copy.connect.subtitle}
          description={copy.connect.description}
        />
        
        <div className="px-4 py-6">
          {connected ? (
            /* Connected State */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-900 mb-2">
                  Account Connected!
                </h3>
                <p className="text-green-700 mb-4">
                  Your {providers.providers.find(p => p.id === provider)?.name} account is now linked
                </p>
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <p className="text-sm text-gray-600 mb-1">Account ending in</p>
                  <p className="font-mono text-lg font-bold text-gray-900">{accountId}</p>
                </div>
              </div>

              <button
                onClick={handleDisconnect}
                className="w-full py-3 px-4 text-red-600 font-medium border border-red-300 rounded-xl hover:bg-red-50 transition-colors"
              >
                Disconnect Account
              </button>
            </motion.div>
          ) : (
            /* Provider Selection */
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 mb-4">
                {copy.connect.selectProvider}
              </h3>
              
              {providers.providers.map((providerItem, index) => (
                <motion.div
                  key={providerItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProviderButton
                    provider={providerItem}
                    isConnecting={connectingProvider === providerItem.id}
                    onClick={handleConnect}
                    disabled={connectingProvider !== null}
                  />
                </motion.div>
              ))}

              {connectingProvider && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
                >
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-blue-800 font-medium">
                      {copy.connect.connecting}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Security Notice */}
          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 text-gray-600 mt-0.5">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Bank-Level Security</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Your data is encrypted and protected. We never store your banking credentials and use read-only access for transaction categorization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

