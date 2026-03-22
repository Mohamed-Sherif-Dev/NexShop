"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/Navbar"
import { useState, useEffect } from "react"
import { ShoppingCart, Star, Heart, SlidersHorizontal } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import Link from "next/link"

type Product = {
  id: string
  name: string
  price: number
  oldPrice?: number
  images: string[]
  category: { name: string }
  featured: boolean
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  const categories = ["all", ...new Set(products.map((p) => p.category.name))]
  const filtered = filter === "all" ? products : products.filter((p) => p.category.name === filter)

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
          <h1 className="text-4xl font-bold mb-2">All Products</h1>
          <p className="text-gray-400">{filtered.length} products available</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3 mb-8 overflow-x-auto pb-2"
        >
          <SlidersHorizontal className="w-4 h-4 text-gray-500 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                filter === cat
                  ? "bg-amber-500 text-black"
                  : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
        )}

        {/* Products Grid */}
        {!loading && (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">📦</div>
                <p className="text-gray-400 text-lg">No products yet</p>
                <p className="text-gray-600 text-sm mt-2">Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group bg-white/3 border border-white/8 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all"
                  >
                    {/* Image */}
                    <Link href={`/products/${product.id}`}>
                      <div className="relative aspect-square overflow-hidden bg-white/5">
                        {product.images[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-4xl">
                            📦
                          </div>
                        )}
                        {product.featured && (
                          <div className="absolute top-2 left-2 bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded-lg">
                            Featured
                          </div>
                        )}
                        {product.oldPrice && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                            Sale
                          </div>
                        )}
                        {/* Wishlist */}
                        <button className="absolute top-2 right-2 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Heart className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </Link>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-gray-500 text-xs mb-1">{product.category.name}</p>
                      <Link href={`/products/${product.id}`}>
                        <h3 className="font-semibold text-sm line-clamp-2 hover:text-amber-400 transition-colors mb-2">
                          {product.name}
                        </h3>
                      </Link>

                      {/* Stars */}
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="text-gray-500 text-xs ml-1">(24)</span>
                      </div>

                      {/* Price + Cart */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-amber-400">${product.price}</span>
                          {product.oldPrice && (
                            <span className="text-gray-600 text-xs line-through ml-2">
                              ${product.oldPrice}
                            </span>
                          )}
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
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}