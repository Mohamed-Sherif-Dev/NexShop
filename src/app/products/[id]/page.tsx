"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/Navbar"
import { useState, useEffect } from "react"
import { ShoppingCart, Star, Heart, ArrowLeft, Minus, Plus, Truck, Shield, RotateCcw } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import Link from "next/link"
import { useParams } from "next/navigation"

type Product = {
  id: string
  name: string
  price: number
  oldPrice?: number
  description: string
  images: string[]
  stock: number
  featured: boolean
  category: { name: string }
}

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  function handleAddToCart() {
    if (!product) return
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      quantity,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 pt-24 grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-white/5 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 bg-white/5 rounded w-3/4" />
            <div className="h-6 bg-white/5 rounded w-1/4" />
            <div className="h-32 bg-white/5 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) return null

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">

        {/* Back */}
        <Link href="/products" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="aspect-square bg-white/3 border border-white/8 rounded-2xl overflow-hidden mb-4">
              {product.images[activeImage] ? (
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl">📦</div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-amber-500" : "border-white/10"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="text-amber-400 text-sm mb-2">{product.category.name}</p>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

              {/* Stars */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-gray-400 text-sm">4.9 (128 reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-amber-400">${product.price}</span>
                {product.oldPrice && (
                  <span className="text-gray-500 text-xl line-through">${product.oldPrice}</span>
                )}
                {product.oldPrice && (
                  <span className="bg-red-500/20 text-red-400 text-sm px-2 py-1 rounded-lg">
                    -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed">{product.description}</p>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-400" : "bg-red-400"}`} />
              <span className="text-sm text-gray-400">
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Quantity:</span>
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 flex items-center justify-center gap-2 font-bold py-4 rounded-2xl transition-all ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-amber-500 hover:bg-amber-400 text-black"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {added ? "Added to Cart! ✓" : "Add to Cart"}
              </motion.button>
              <button className="w-14 h-14 bg-white/5 border border-white/10 hover:border-red-500/30 rounded-2xl flex items-center justify-center transition-colors">
                <Heart className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/8">
              {[
                { icon: Truck, label: "Free Shipping", sub: "On orders $50+" },
                { icon: Shield, label: "Secure Pay", sub: "100% Protected" },
                { icon: RotateCcw, label: "Easy Returns", sub: "30-day policy" },
              ].map((f) => (
                <div key={f.label} className="text-center">
                  <f.icon className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <p className="text-xs font-medium">{f.label}</p>
                  <p className="text-xs text-gray-500">{f.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}