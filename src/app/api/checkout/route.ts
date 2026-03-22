import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { items, address } = await req.json()

  const total = items.reduce(
    (acc: number, item: { price: number; quantity: number }) =>
      acc + item.price * item.quantity,
    0
  )

  const order = await prisma.order.create({
  data: {
    userId: session.user.id,
    total,
    address,
    status: "PENDING",
    items: {
      create: items.map((item: {
        id: string
        price: number
        quantity: number
      }) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
    },
  },
})

  const lineItems = items.map((item: {
    name: string
    price: number
    quantity: number
    image: string
  }) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.name,
        images: item.image ? [item.image] : [],
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }))

  const checkoutSession = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?orderId=${order.id}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
    metadata: { orderId: order.id },
  })

  return NextResponse.json({ url: checkoutSession.url })
}