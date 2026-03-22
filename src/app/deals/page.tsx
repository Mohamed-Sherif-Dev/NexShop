"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/Navbar"
import { useEffect, useState } from "react"
import { ShoppingCart, Star, Flame } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import Link from "next/link"

type Product = {
  id: string
  name: string
  price: number
  oldPrice: number
  images: string[]
  category: { name: string }
}

export default function DealsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        const deals = data.filter((p: Product) => p.oldPrice)
        setProducts(deals)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-24 pb-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
              <Flame className="w-5 h-5 text-red-400" />
            </div>
            <span className="text-red-400 font-semibold">Hot Deals</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Today's Deals 🔥</h1>
          <p className="text-gray-400">{products.length} products on sale — limited time offers!</p>
        </motion.div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-red-500/10 via-orange-500/10 to-amber-500/10 border border-red-500/20 rounded-2xl p-6 mb-10 text-center"
        >
          <p className="text-2xl font-bold mb-1">Save up to <span className="text-amber-400">50% OFF</span></p>
          <p className="text-gray-400 text-sm">Free shipping on orders over $50</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden animate-pulse">
                <div className="aspect-square bg-white/5" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                  <div className="h-4 bg-white/5 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🏷️</div>
            <p className="text-gray-400 text-lg">No deals available right now</p>
            <p className="text-gray-600 text-sm mt-2">Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product, i) => {
              const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-white/3 border border-white/8 rounded-2xl overflow-hidden hover:border-red-500/30 transition-all"
                >
                  <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-white/5">
                      {product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">📦</div>
                      )}
                      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                        -{discount}%
                      </div>
                    </div>
                  </Link>
                  <div className="p-4">
                    <p className="text-gray-500 text-xs mb-1">{product.category.name}</p>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-semibold text-sm line-clamp-2 hover:text-amber-400 transition-colors mb-2">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-amber-400">${product.price}</span>
                        <span className="text-gray-600 text-xs line-through ml-2">${product.oldPrice}</span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addItem({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.images[0] || "",
                          quantity: 1,
                        })}
                        className="w-8 h-8 bg-amber-500 hover:bg-amber-400 text-black rounded-xl flex items-center justify-center transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}