"use client"

import React, { createContext, useContext, useState } from "react"
import { Toast } from "@/components/ui/toast"

const ToastContext = createContext()

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  // ✅ Menerima parameter satu per satu (title, description, variant)
  const showToast = (title, description, variant = "default") => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, title, description, variant }])

    // Hapus toast otomatis setelah 3 detik
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Tempat render toast */}
      <div className="fixed top-4 right-4 flex flex-col space-y-2 z-[9999]">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}

