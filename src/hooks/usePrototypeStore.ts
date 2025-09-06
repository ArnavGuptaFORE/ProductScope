import { useState, useEffect, useCallback } from 'react'

export interface Split {
  id: string
  name: string
  amount: number
  due: string
  members: string[]
  shares: Record<string, number>
  createdAt: string
}

export interface Nudge {
  id: string
  title: string
  description: string
  actionType: 'reduce_budget' | 'increase_savings' | 'optimize_spending'
  delta: number
  category?: string
  status: 'new' | 'applied' | 'snoozed' | 'dismissed'
  createdAt: string
  snoozedUntil?: string
}

export interface Reminder {
  id: string
  title: string
  description: string
  due: string
  type: 'budget' | 'split' | 'goal'
  completed: boolean
}

export interface PrototypeState {
  personaId: string | null
  goals: string[]
  connected: boolean
  provider?: string
  accountId?: string
  splits: Split[]
  budget: Record<string, number>
  nudges: Nudge[]
  reminders: Reminder[]
  onboardingCompleted: boolean
  lastUpdated: string
}

const STORAGE_KEY = 'productscope/prototype/v1'

const initialState: PrototypeState = {
  personaId: null,
  goals: [],
  connected: false,
  splits: [],
  budget: {},
  nudges: [],
  reminders: [],
  onboardingCompleted: false,
  lastUpdated: new Date().toISOString()
}

export function usePrototypeStore() {
  const [state, setState] = useState<PrototypeState>(initialState)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsedState = JSON.parse(stored)
        setState(parsedState)
      }
    } catch (error) {
      console.error('Failed to load prototype state:', error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        const stateToSave = {
          ...state,
          lastUpdated: new Date().toISOString()
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave))
      } catch (error) {
        console.error('Failed to save prototype state:', error)
      }
    }
  }, [state, isLoaded])

  // Actions
  const setPersona = useCallback((personaId: string) => {
    setState(prev => ({ ...prev, personaId }))
  }, [])

  const setGoals = useCallback((goals: string[]) => {
    setState(prev => ({ ...prev, goals }))
  }, [])

  const completeOnboarding = useCallback(() => {
    setState(prev => ({ ...prev, onboardingCompleted: true }))
  }, [])

  const connectAccount = useCallback((provider: string, accountId: string) => {
    setState(prev => ({
      ...prev,
      connected: true,
      provider,
      accountId
    }))
  }, [])

  const disconnectAccount = useCallback(() => {
    setState(prev => ({
      ...prev,
      connected: false,
      provider: undefined,
      accountId: undefined
    }))
  }, [])

  const addSplit = useCallback((split: Omit<Split, 'id' | 'createdAt'>) => {
    const newSplit: Split = {
      ...split,
      id: `split_${Date.now()}`,
      createdAt: new Date().toISOString()
    }
    setState(prev => ({
      ...prev,
      splits: [...prev.splits, newSplit]
    }))
    return newSplit
  }, [])

  const updateSplit = useCallback((id: string, updates: Partial<Split>) => {
    setState(prev => ({
      ...prev,
      splits: prev.splits.map(split =>
        split.id === id ? { ...split, ...updates } : split
      )
    }))
  }, [])

  const deleteSplit = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      splits: prev.splits.filter(split => split.id !== id)
    }))
  }, [])

  const setBudget = useCallback((budget: Record<string, number>) => {
    setState(prev => ({ ...prev, budget }))
  }, [])

  const updateBudgetCategory = useCallback((categoryId: string, amount: number) => {
    setState(prev => ({
      ...prev,
      budget: {
        ...prev.budget,
        [categoryId]: amount
      }
    }))
  }, [])

  const addNudge = useCallback((nudge: Omit<Nudge, 'id' | 'createdAt'>) => {
    const newNudge: Nudge = {
      ...nudge,
      id: `nudge_${Date.now()}`,
      createdAt: new Date().toISOString()
    }
    setState(prev => ({
      ...prev,
      nudges: [...prev.nudges, newNudge]
    }))
    return newNudge
  }, [])

  const updateNudge = useCallback((id: string, updates: Partial<Nudge>) => {
    setState(prev => ({
      ...prev,
      nudges: prev.nudges.map(nudge =>
        nudge.id === id ? { ...nudge, ...updates } : nudge
      )
    }))
  }, [])

  const applyNudge = useCallback((id: string) => {
    const nudge = state.nudges.find(n => n.id === id)
    if (!nudge) return

    // Apply the nudge based on its type
    setState(prev => {
      const updates: Partial<PrototypeState> = {
        nudges: prev.nudges.map(n =>
          n.id === id ? { ...n, status: 'applied' } : n
        )
      }

      // Apply budget changes if applicable
      if (nudge.actionType === 'reduce_budget' && nudge.category) {
        updates.budget = {
          ...prev.budget,
          [nudge.category]: Math.max(0, (prev.budget[nudge.category] || 0) - nudge.delta)
        }
      }

      return { ...prev, ...updates }
    })
  }, [state.nudges])

  const snoozeNudge = useCallback((id: string, days: number = 7) => {
    const snoozedUntil = new Date()
    snoozedUntil.setDate(snoozedUntil.getDate() + days)
    
    updateNudge(id, {
      status: 'snoozed',
      snoozedUntil: snoozedUntil.toISOString()
    })
  }, [updateNudge])

  const dismissNudge = useCallback((id: string) => {
    updateNudge(id, { status: 'dismissed' })
  }, [updateNudge])

  const addReminder = useCallback((reminder: Omit<Reminder, 'id'>) => {
    const newReminder: Reminder = {
      ...reminder,
      id: `reminder_${Date.now()}`
    }
    setState(prev => ({
      ...prev,
      reminders: [...prev.reminders, newReminder]
    }))
    return newReminder
  }, [])

  const updateReminder = useCallback((id: string, updates: Partial<Reminder>) => {
    setState(prev => ({
      ...prev,
      reminders: prev.reminders.map(reminder =>
        reminder.id === id ? { ...reminder, ...updates } : reminder
      )
    }))
  }, [])

  const deleteReminder = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      reminders: prev.reminders.filter(reminder => reminder.id !== id)
    }))
  }, [])

  const resetDemo = useCallback(() => {
    setState(initialState)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Failed to clear prototype state:', error)
    }
  }, [])

  return {
    // State
    ...state,
    isLoaded,
    
    // Actions
    setPersona,
    setGoals,
    completeOnboarding,
    connectAccount,
    disconnectAccount,
    addSplit,
    updateSplit,
    deleteSplit,
    setBudget,
    updateBudgetCategory,
    addNudge,
    updateNudge,
    applyNudge,
    snoozeNudge,
    dismissNudge,
    addReminder,
    updateReminder,
    deleteReminder,
    resetDemo
  }
}

