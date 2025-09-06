'use client'

import { ToastContainer, useToast } from '@/components/Toast'

export default function PrototypeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { toasts, removeToast } = useToast()

  return (
    <>
      {children}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  )
}

