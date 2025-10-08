import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"
import "./index.css"

// 🔹 Import ToastProvider dari hooks
import { ToastProvider } from "./hooks/use-toast.jsx"

// Jika kamu pakai mode Strict (disarankan)
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 🔹 Bungkus seluruh aplikasi dengan ToastProvider */}
    <ToastProvider>
      <App />
    </ToastProvider>
  </React.StrictMode>
)
