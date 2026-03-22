import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import { Package, ArrowRight, ShoppingBag } from "lucide-react"

export default async function OrdersPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/login")

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: {
        include: { product: true },
      },
    },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Orders</h1>
          <p className="text-gray-400">{orders.length} orders total</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400 text-xl mb-2">No orders yet</p>
            <p className="text-gray-600 text-sm mb-8">Start shopping to see your orders here</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-3 rounded-2xl transition-colors"
            >
              Browse Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden"
              >
                {/* Order Header */}
                <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                      <Package className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="font-mono text-sm text-gray-400">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                      <p className="text-xs text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-amber-400 font-bold text-lg">
                      ${order.total.toFixed(2)}
                    </span>
                    <span className={`text-xs px-3 py-1.5 rounded-full font-semibold ${
                      order.status === "PAID"
                        ? "bg-green-500/20 text-green-400 border border-green-500/20"
                        : order.status === "SHIPPED"
                        ? "bg-blue-500/20 text-blue-400 border border-blue-500/20"
                        : order.status === "DELIVERED"
                        ? "bg-purple-500/20 text-purple-400 border border-purple-500/20"
                        : order.status === "CANCELLED"
                        ? "bg-red-500/20 text-red-400 border border-red-500/20"
                        : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="divide-y divide-white/5">
                  {order.items.map((item) => (
                    <div key={item.id} className="px-6 py-4 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/5 shrink-0">
                        {item.product.images[0] ? (
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.product.id}`}
                          className="font-medium hover:text-amber-400 transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-gray-500 text-sm">
                          Qty: {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <p className="font-bold text-amber-400 shrink-0">
                        ${(item.quantity * item.price).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                {order.address && (
                  <div className="px-6 py-3 bg-white/2 border-t border-white/5">
                    <p className="text-gray-500 text-xs">
                      📍 {order.address}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}