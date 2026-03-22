import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Plus, Pencil, Package } from "lucide-react"

export default async function AdminProductsPage() {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== "ADMIN") redirect("/")

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl px-6 h-16 flex items-center justify-between">
        <Link href="/admin" className="font-bold">
          NexShop <span className="text-amber-400">Admin</span>
        </Link>
        <Link href="/admin/products/new" className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2 rounded-xl transition-colors text-sm">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">Products ({products.length})</h1>

        <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
          <div className="divide-y divide-white/5">
            {products.map((product) => (
              <div key={product.id} className="px-6 py-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/5 shrink-0">
                  {product.images[0] ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xl">📦</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-gray-500 text-sm">{product.category.name} · {product.stock} in stock</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-amber-400 font-bold">${product.price}</span>
                  {product.featured && (
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">Featured</span>
                  )}
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="w-8 h-8 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5 text-gray-400" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}