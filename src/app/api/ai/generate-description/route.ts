import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { productName } = await req.json()

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "openai/gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `Write a high-converting e-commerce product description for "${productName}". Use 2-3 short sentences only.`,
      },
    ],
  }),
})

const data = await response.json()

// 🔥 مهم
console.log("OPENROUTER RESPONSE:", data)

// check لو في error
if (!response.ok) {
  return NextResponse.json(
    { error: data.error || "Something went wrong" },
    { status: 500 }
  )
}

const description =
  data.choices?.[0]?.message?.content ||
  data.choices?.[0]?.text ||
  ""

return NextResponse.json({ description })
}