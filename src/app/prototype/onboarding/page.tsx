'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import AppShell from '@/components/AppShell'
import StepHeader from '@/components/StepHeader'
import PersonaCard from '@/components/PersonaCard'
import { usePrototypeStore } from '@/hooks/usePrototypeStore'
import { useToast } from '@/components/Toast'

// Import content
import personas from '@/content/personas.json'
import copy from '@/content/copy.json'

type OnboardingStep = 'welcome' | 'persona' | 'goals'

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome')
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null)
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  
  const { 
    personaId, 
    goals, 
    setPersona, 
    setGoals, 
    completeOnboarding,
    isLoaded 
  } = usePrototypeStore()
  const { success, error } = useToast()

  // Load existing data if available
  useEffect(() => {
    if (isLoaded && personaId) {
      setSelectedPersona(personaId)
      setSelectedGoals(goals)
    }
  }, [isLoaded, personaId, goals])

  const handleContinue = () => {
    if (currentStep === 'welcome') {
      setCurrentStep('persona')
    } else if (currentStep === 'persona') {
      if (!selectedPersona) {
        error('Selection Required', 'Please select a persona to continue')
        return
      }
      setPersona(selectedPersona)
      setCurrentStep('goals')
    } else if (currentStep === 'goals') {
      if (selectedGoals.length === 0) {
        error('Selection Required', 'Please select at least one goal')
        return
      }
      setGoals(selectedGoals)
      completeOnboarding()
      success('Onboarding Complete!', 'Your profile has been set up successfully')
      router.push('/prototype/connect')
    }
  }

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    )
  }

  const canContinue = () => {
    if (currentStep === 'welcome') return true
    if (currentStep === 'persona') return selectedPersona !== null
    if (currentStep === 'goals') return selectedGoals.length > 0
    return false
  }

  const getStepNumber = () => {
    switch (currentStep) {
      case 'welcome': return 1
      case 'persona': return 2
      case 'goals': return 3
      default: return 1
    }
  }

  return (
    <AppShell
      title="Getting Started"
      currentStep={getStepNumber()}
      totalSteps={6}
      showProgress={true}
      backHref={currentStep === 'welcome' ? '/' : undefined}
      bottomAction={
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          disabled={!canContinue()}
          className={`w-full py-4 rounded-xl font-semibold transition-colors ${
            canContinue()
              ? 'bg-teal-600 text-white hover:bg-teal-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {currentStep === 'goals' ? 'Complete Setup' : 'Continue'}
        </motion.button>
      }
    >
      <div className="max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Welcome Step */}
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StepHeader
                step={1}
                title={copy.onboarding.welcome.title}
                subtitle={copy.onboarding.welcome.subtitle}
                description={copy.onboarding.welcome.description}
              />
              
              <div className="px-4 py-8">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-900 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white font-bold text-2xl">🚀</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Welcome to ProductScope!
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    We'll personalize your experience in just 3 quick steps. 
                    This helps us provide relevant financial guidance tailored to your student life.
                  </p>
                  <div className="flex justify-center gap-2">
                    <div className="w-3 h-3 bg-teal-600 rounded-full"></div>
                    <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                    <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Persona Selection Step */}
          {currentStep === 'persona' && (
            <motion.div
              key="persona"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StepHeader
                step={2}
                title={copy.onboarding.persona.title}
                subtitle={copy.onboarding.persona.subtitle}
                description={copy.onboarding.persona.description}
              />
              
              <div className="px-4 py-6 space-y-4">
                {personas.personas.map((persona) => (
                  <motion.div
                    key={persona.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedPersona(persona.id)}
                    className={`cursor-pointer transition-all duration-200 ${
                      selectedPersona === persona.id 
                        ? 'ring-2 ring-teal-500 ring-offset-2' 
                        : ''
                    }`}
                  >
                    <PersonaCard persona={persona} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Goals Selection Step */}
          {currentStep === 'goals' && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StepHeader
                step={3}
                title={copy.onboarding.goals.title}
                subtitle={copy.onboarding.goals.subtitle}
                description={copy.onboarding.goals.description}
              />
              
              <div className="px-4 py-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {copy.onboarding.goals.options.map((goal, index) => (
                    <motion.button
                      key={goal}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleGoal(goal)}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                        selectedGoals.includes(goal)
                          ? 'border-teal-500 bg-teal-50 text-teal-900'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-teal-300'
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedGoals.includes(goal)
                            ? 'border-teal-500 bg-teal-500'
                            : 'border-gray-300'
                        }`}>
                          {selectedGoals.includes(goal) && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="font-medium">{goal}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
                
                {selectedGoals.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-xl"
                  >
                    <p className="text-sm text-teal-800">
                      <strong>{selectedGoals.length} goal{selectedGoals.length !== 1 ? 's' : ''} selected.</strong> 
                      {' '}We'll customize your experience based on these priorities.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  )
}

