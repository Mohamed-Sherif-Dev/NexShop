import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Package, ShoppingBag, Users, DollarSign, Plus } from "lucide-react"

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== "ADMIN") redirect("/")

  const [products, orders, users] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
  ])

  const revenue = await prisma.order.aggregate({
    where: { status: "PAID" },
    _sum: { total: true },
  })

  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { user: true },
  })

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Admin Navbar */}
      <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-black font-bold text-sm">N</div>
          <span className="font-bold">NexShop <span className="text-amber-400">Admin</span></span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="text-sm text-gray-400 hover:text-white transition-colors">Products</Link>
          <Link href="/admin/orders" className="text-sm text-gray-400 hover:text-white transition-colors">Orders</Link>
          <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">← Store</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">Welcome back, {session.user.name}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Products", value: products, icon: Package, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Orders", value: orders, icon: ShoppingBag, color: "text-green-400", bg: "bg-green-500/10" },
            { label: "Customers", value: users, icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "Revenue", value: `$${(revenue._sum.total || 0).toFixed(0)}`, icon: DollarSign, color: "text-amber-400", bg: "bg-amber-500/10" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/3 border border-white/8 rounded-2xl p-5">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Link href="/admin/products/new">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 hover:bg-amber-500/15 transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg">Add New Product</h3>
              </div>
              <p className="text-gray-400 text-sm">Add a new product to your store with AI-generated description</p>
            </div>
          </Link>
          <Link href="/admin/orders">
            <div className="bg-white/3 border border-white/8 rounded-2xl p-6 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <ShoppingBag className="w-5 h-5 text-green-400" />
                <h3 className="font-bold text-lg">Manage Orders</h3>
              </div>
              <p className="text-gray-400 text-sm">View and update order status for all customer orders</p>
            </div>
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between">
            <h2 className="font-bold text-lg">Recent Orders</h2>
            <Link href="/admin/orders" className="text-amber-400 text-sm hover:text-amber-300">View all</Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentOrders.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500">No orders yet</div>
            ) : (
              recentOrders.map((order) => (
                <div key={order.id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{order.user.name || order.user.email}</p>
                    <p className="text-gray-500 text-xs">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-amber-400 font-bold">${order.total.toFixed(2)}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      order.status === "PAID" ? "bg-green-500/20 text-green-400" :
                      order.status === "PENDING" ? "bg-yellow-500/20 text-yellow-400" :
                      "bg-gray-500/20 text-gray-400"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}