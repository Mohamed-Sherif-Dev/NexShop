"use client"

import { motion, AnimatePresence } from "framer-motion"
import Navbar from "@/components/Navbar"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ShoppingCart, Star, Search } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import Link from "next/link"
import { Suspense } from "react"

type Product = {
  id: string
  name: string
  price: number
  oldPrice?: number
  images: string[]
  category: { name: string }
}

function SearchContent() {
  const searchParams = useSearchParams()
  const q = searchParams.get("q") || ""
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    if (!q) return
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
  }, [q])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold mb-2">
            {q ? `Results for "${q}"` : "Search Products"}
          </h1>
          {q && <p className="text-gray-400">{products.length} products found</p>}
        </motion.div>

        {!q && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Type something to search</p>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden animate-pulse">
                <div className="aspect-square bg-white/5" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                  <div className="h-4 bg-white/5 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && q && products.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-400 text-lg">No products found for "{q}"</p>
            <Link href="/products" className="text-amber-400 hover:text-amber-300 text-sm mt-2 block">
              Browse all products →
            </Link>
          </div>
        )}

        <AnimatePresence>
          {!loading && products.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-white/3 border border-white/8 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all"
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
                      <span className="font-bold text-amber-400">${product.price}</span>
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
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
      <SearchContent />
    </Suspense>
  )
}