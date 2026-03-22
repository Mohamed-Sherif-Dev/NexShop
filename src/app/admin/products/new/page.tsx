"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Sparkles, Plus, ArrowLeft, Image as ImageIcon } from "lucide-react"

export default function NewProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    oldPrice: "",
    stock: "",
    categoryId: "",
    featured: false,
    images: [""],
  })

  // Load categories
  useState(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
  })

  async function generateDescription() {
    if (!form.name) return
    setAiLoading(true)
    const res = await fetch("/api/ai/generate-description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productName: form.name }),
    })
    const data = await res.json()
    setForm({ ...form, description: data.description })
    setAiLoading(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: parseFloat(form.price),
        oldPrice: form.oldPrice ? parseFloat(form.oldPrice) : null,
        stock: parseInt(form.stock),
        images: form.images.filter((img) => img.trim()),
      }),
    })

    setLoading(false)
    router.push("/admin/products")
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl px-6 h-16 flex items-center justify-between">
        <Link href="/admin/products" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
        <span className="font-bold text-amber-400">Add New Product</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name */}
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Product Name *</label>
            <input
              required
              type="text"
              placeholder="e.g. iPhone 15 Pro Max"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
            />
          </div>

          {/* Description + AI */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-gray-400">Description *</label>
              <button
                type="button"
                onClick={generateDescription}
                disabled={!form.name || aiLoading}
                className="flex items-center gap-1.5 text-xs bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border border-purple-500/30 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
              >
                <Sparkles className="w-3 h-3" />
                {aiLoading ? "Generating..." : "Generate with AI"}
              </button>
            </div>
            <textarea
              required
              rows={4}
              placeholder="Product description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
            />
          </div>

          {/* Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Price ($) *</label>
              <input
                required
                type="number"
                step="0.01"
                placeholder="99.99"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Old Price ($)</label>
              <input
                type="number"
                step="0.01"
                placeholder="149.99"
                value={form.oldPrice}
                onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
            </div>
          </div>

          {/* Stock + Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Stock *</label>
              <input
                required
                type="number"
                placeholder="100"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Category *</label>
              <select
                required
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500/50 transition-colors"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-gray-900">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Images */}
          <div>
            <label className="text-sm text-gray-400 mb-2 block">
              <ImageIcon className="w-4 h-4 inline mr-1" />
              Image URLs
            </label>
            {form.images.map((img, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={img}
                  onChange={(e) => {
                    const newImages = [...form.images]
                    newImages[i] = e.target.value
                    setForm({ ...form, images: newImages })
                  }}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                />
                {i === form.images.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, images: [...form.images, ""] })}
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Featured */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="featured"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 accent-amber-500"
            />
            <label htmlFor="featured" className="text-sm text-gray-300">
              Featured Product — appears at top of listings
            </label>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <Link
              href="/admin/products"
              className="flex-1 flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 text-white py-3 rounded-2xl transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-black font-bold py-3 rounded-2xl transition-colors"
            >
              {loading ? "Creating..." : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}