"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import { useCartStore } from "@/store/cartStore"
import { useEffect } from "react"
import { CheckCircle, Package, ArrowRight } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function SuccessContent() {
  const clearCart = useCartStore((s) => s.clearCart)
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  useEffect(() => {
    clearCart()
    if (orderId) {
      fetch(`/api/orders/${orderId}/confirm`, { method: "POST" })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-4">
      <Navbar />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-24 h-24 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-12 h-12 text-green-400" />
        </motion.div>

        <h1 className="text-4xl font-bold mb-4">Order Confirmed! 🎉</h1>
        <p className="text-gray-400 mb-8">
          Your payment was successful. We'll send you a confirmation email shortly.
        </p>

        {orderId && (
          <div className="bg-white/3 border border-white/8 rounded-2xl p-4 mb-8">
            <div className="flex items-center gap-2 justify-center text-gray-400 text-sm">
              <Package className="w-4 h-4" />
              <span>Order ID: <span className="text-white font-mono">{orderId.slice(0, 8)}...</span></span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/products"
            className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-3 rounded-2xl transition-colors"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/orders"
            className="flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 text-white px-6 py-3 rounded-2xl transition-colors"
          >
            View Orders
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
      <SuccessContent />
    </Suspense>
  )
}