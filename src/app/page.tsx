"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import { ArrowRight, Sparkles, Shield, Zap, Star } from "lucide-react"

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div {...fadeUp} className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm px-4 py-1.5 rounded-full mb-8">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Shopping Experience</span>
          </motion.div>

          <motion.h1
            variants={stagger}
            initial="initial"
            animate="animate"
            className="text-6xl md:text-8xl font-bold mb-6 leading-none tracking-tight"
          >
            <motion.span variants={fadeUp} className="block">
              Shop the
            </motion.span>
            <motion.span
              variants={fadeUp}
              className="block bg-gradient-to-r from-amber-400 via-orange-400 to-amber-600 bg-clip-text text-transparent"
            >
              Future
            </motion.span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto"
          >
            Discover thousands of products with AI-powered recommendations.
            Fast shipping, secure payments, unbeatable prices.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/products"
              className="group flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-2xl transition-all hover:scale-105 text-lg"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/categories"
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-2xl transition-all text-lg"
            >
              Browse Categories
            </Link>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="max-w-3xl mx-auto mt-20 grid grid-cols-3 gap-4"
        >
          {[
            { value: "10K+", label: "Products" },
            { value: "50K+", label: "Customers" },
            { value: "4.9★", label: "Rating" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/3 border border-white/8 rounded-2xl p-6 text-center backdrop-blur-sm"
            >
              <div className="text-3xl font-bold text-amber-400">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Categories Preview */}
      <section className="px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-10"
          >
            <h2 className="text-3xl font-bold">Shop by Category</h2>
            <Link href="/categories" className="text-amber-400 hover:text-amber-300 text-sm flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Electronics", emoji: "📱", color: "from-blue-500/20 to-blue-500/5" },
              { name: "Fashion", emoji: "👕", color: "from-purple-500/20 to-purple-500/5" },
              { name: "Home", emoji: "🏠", color: "from-green-500/20 to-green-500/5" },
              { name: "Sports", emoji: "⚽", color: "from-amber-500/20 to-amber-500/5" },
            ].map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <Link href={`/categories/${cat.name.toLowerCase()}`}>
                  <div className={`bg-gradient-to-br ${cat.color} border border-white/8 rounded-2xl p-8 text-center cursor-pointer`}>
                    <div className="text-5xl mb-3">{cat.emoji}</div>
                    <div className="font-semibold">{cat.name}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Why NexShop?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Built with Next.js 15 for instant page loads and smooth navigation.", color: "text-amber-400", bg: "bg-amber-500/10" },
              { icon: Shield, title: "Secure Payments", desc: "All payments processed securely through Stripe. Your data is safe.", color: "text-green-400", bg: "bg-green-500/10" },
              { icon: Sparkles, title: "AI Recommendations", desc: "Smart product suggestions powered by AI that learns your preferences.", color: "text-purple-400", bg: "bg-purple-500/10" },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white/3 border border-white/8 rounded-2xl p-6"
              >
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-3xl p-12 text-center"
        >
          <div className="text-5xl mb-4">🛍️</div>
          <h2 className="text-3xl font-bold mb-4">Ready to start shopping?</h2>
          <p className="text-gray-400 mb-8">
            Join thousands of happy customers. Free shipping on orders over $50.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-10 py-4 rounded-2xl transition-all hover:scale-105 text-lg"
          >
            Explore Products <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-500 rounded-md flex items-center justify-center">
              <Zap className="w-3 h-3 text-black" fill="black" />
            </div>
            <span className="font-bold">NexShop</span>
          </div>
          <p className="text-gray-600 text-sm">Built by Mohammed Sherif</p>
        </div>
      </footer>
    </div>
  )
}