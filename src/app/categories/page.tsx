"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/Navbar"
import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

type Category = {
  id: string
  name: string
  slug: string
  image: string | null
  _count: { products: number }
}

const CATEGORY_EMOJIS: Record<string, string> = {
  electronics: "📱",
  fashion: "👕",
  home: "🏠",
  sports: "⚽",
}

const CATEGORY_COLORS: Record<string, string> = {
  electronics: "from-blue-500/20 to-blue-500/5 border-blue-500/20",
  fashion: "from-purple-500/20 to-purple-500/5 border-purple-500/20",
  home: "from-green-500/20 to-green-500/5 border-green-500/20",
  sports: "from-amber-500/20 to-amber-500/5 border-amber-500/20",
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/categories?withCount=true")
      .then((r) => r.json())
      .then((data) => {
        setCategories(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold mb-2">Categories</h1>
          <p className="text-gray-400">Browse products by category</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square bg-white/3 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <Link href={`/categories/${cat.slug}`}>
                  <div className={`bg-gradient-to-br ${CATEGORY_COLORS[cat.slug] || "from-gray-500/20 to-gray-500/5 border-gray-500/20"} border rounded-2xl p-8 text-center cursor-pointer h-full`}>
                    <div className="text-6xl mb-4">
                      {CATEGORY_EMOJIS[cat.slug] || cat.image || "📦"}
                    </div>
                    <h3 className="font-bold text-lg mb-1">{cat.name}</h3>
                    <p className="text-gray-500 text-sm">{cat._count.products} products</p>
                    <div className="mt-4 flex items-center justify-center gap-1 text-amber-400 text-sm">
                      <span>Browse</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}