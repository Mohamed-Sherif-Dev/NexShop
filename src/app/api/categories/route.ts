import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const withCount = searchParams.get("withCount")

  const categories = await prisma.category.findMany({
    include: withCount ? { _count: { select: { products: true } } } : undefined,
  })

  return NextResponse.json(categories)
}