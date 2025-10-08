"use client"

import React, { useState } from "react"
import { Toast } from "@/components/ui/toast"

export const Toaster = () => {
  const [toasts, setToasts] = useState([])

  window.showToast = ({ title, description, variant = "default" }) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, title, description, variant }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }

  return (
    <div className="fixed top-4 right-4 flex flex-col space-y-2 z-[9999]">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          title={toast.title}
          description={toast.description}
          variant={toast.variant}
        />
      ))}
    </div>
  )
}
