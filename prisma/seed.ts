import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "electronics" },
      update: {},
      create: { name: "Electronics", slug: "electronics", image: "📱" },
    }),
    prisma.category.upsert({
      where: { slug: "fashion" },
      update: {},
      create: { name: "Fashion", slug: "fashion", image: "👕" },
    }),
    prisma.category.upsert({
      where: { slug: "home" },
      update: {},
      create: { name: "Home", slug: "home", image: "🏠" },
    }),
    prisma.category.upsert({
      where: { slug: "sports" },
      update: {},
      create: { name: "Sports", slug: "sports", image: "⚽" },
    }),
  ])

  const [electronics, fashion, home, sports] = categories

  // Products
  const products = [
    {
      name: "iPhone 15 Pro Max",
      slug: "iphone-15-pro-max",
      description: "The most powerful iPhone ever with A17 Pro chip, titanium design, and pro camera system.",
      price: 1199,
      oldPrice: 1299,
      images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500"],
      stock: 50,
      featured: true,
      categoryId: electronics.id,
    },
    {
      name: "MacBook Air M3",
      slug: "macbook-air-m3",
      description: "Supercharged by M3 chip. Up to 18 hours battery life. Incredibly thin and light.",
      price: 1299,
      oldPrice: 1499,
      images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"],
      stock: 30,
      featured: true,
      categoryId: electronics.id,
    },
    {
      name: "Sony WH-1000XM5",
      slug: "sony-wh-1000xm5",
      description: "Industry-leading noise canceling headphones with 30-hour battery life.",
      price: 349,
      oldPrice: 399,
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
      stock: 100,
      featured: false,
      categoryId: electronics.id,
    },
    {
      name: "Samsung 4K OLED TV",
      slug: "samsung-4k-oled-tv",
      description: "65-inch 4K OLED display with HDR10+ and Dolby Atmos sound.",
      price: 1799,
      images: ["https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=500"],
      stock: 20,
      featured: false,
      categoryId: electronics.id,
    },
    {
      name: "Nike Air Max 270",
      slug: "nike-air-max-270",
      description: "Lightweight, breathable design with Max Air cushioning for all-day comfort.",
      price: 149,
      oldPrice: 180,
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"],
      stock: 200,
      featured: true,
      categoryId: fashion.id,
    },
    {
      name: "Levi's 501 Jeans",
      slug: "levis-501-jeans",
      description: "The original straight fit jeans. Classic 5-pocket styling, button fly.",
      price: 89,
      images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"],
      stock: 150,
      featured: false,
      categoryId: fashion.id,
    },
    {
      name: "Adidas Hoodie",
      slug: "adidas-hoodie",
      description: "Premium cotton blend hoodie with iconic trefoil logo. Comfortable and stylish.",
      price: 69,
      oldPrice: 89,
      images: ["https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500"],
      stock: 80,
      featured: false,
      categoryId: fashion.id,
    },
    {
      name: "Dyson V15 Vacuum",
      slug: "dyson-v15-vacuum",
      description: "Powerful cordless vacuum with laser dust detection and 60-min battery.",
      price: 699,
      oldPrice: 799,
      images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500"],
      stock: 40,
      featured: true,
      categoryId: home.id,
    },
    {
      name: "Nespresso Coffee Machine",
      slug: "nespresso-coffee-machine",
      description: "Barista-quality coffee at home. Compatible with all Nespresso capsules.",
      price: 199,
      images: ["https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500"],
      stock: 60,
      featured: false,
      categoryId: home.id,
    },
    {
      name: "Yoga Mat Premium",
      slug: "yoga-mat-premium",
      description: "Non-slip premium yoga mat with alignment lines. 6mm thickness for joint support.",
      price: 49,
      oldPrice: 69,
      images: ["https://images.unsplash.com/photo-1601925228737-97c87f723f5d?w=500"],
      stock: 300,
      featured: false,
      categoryId: sports.id,
    },
    {
      name: "Dumbbells Set 20kg",
      slug: "dumbbells-set-20kg",
      description: "Adjustable dumbbell set. Perfect for home workouts. Anti-slip grip.",
      price: 129,
      images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500"],
      stock: 50,
      featured: false,
      categoryId: sports.id,
    },
    {
      name: "Apple Watch Series 9",
      slug: "apple-watch-series-9",
      description: "Advanced health features including ECG, blood oxygen, and crash detection.",
      price: 399,
      oldPrice: 449,
      images: ["https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"],
      stock: 75,
      featured: true,
      categoryId: electronics.id,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    })
  }

  console.log("✅ Seeded successfully!")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())