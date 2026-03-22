import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get("category")
  const featured = searchParams.get("featured")

  const products = await prisma.product.findMany({
    where: {
      ...(category && { category: { slug: category } }),
      ...(featured && { featured: true }),
    },
    include: { category: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  })

  return NextResponse.json(products)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { name, description, price, oldPrice, images, stock, featured, categoryId } = body

  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")

  const product = await prisma.product.create({
    data: { name, slug, description, price, oldPrice, images, stock, featured, categoryId },
  })

  return NextResponse.json(product)
}