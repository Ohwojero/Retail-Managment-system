// Seed database with demo data
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  // Create demo warehouses
  const warehouse1 = await prisma.warehouse.create({
    data: {
      name: "Main Store",
      code: "MS-001",
      type: "store",
      isPrimary: true,
    },
  })

  const warehouse2 = await prisma.warehouse.create({
    data: {
      name: "Branch 1",
      code: "BR-001",
      type: "store",
      isPrimary: false,
    },
  })

  // Create demo products
  const product1 = await prisma.product.create({
    data: {
      sku: "SKU001",
      name: "Widget A",
      description: "Premium widget",
      category: "Hardware",
      costPrice: 25.0,
      retailPrice: 49.99,
      reorderPoint: 10,
      leadTimeDays: 7,
    },
  })

  console.log("✓ Seeding completed successfully")
  console.log(`✓ Created ${1} warehouse(s)`)
  console.log(`✓ Created ${1} product(s)`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
