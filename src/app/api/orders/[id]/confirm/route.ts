import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  await prisma.order.update({
    where: { id },
    data: { status: "PAID" },
  })

  return NextResponse.json({ success: true })
}