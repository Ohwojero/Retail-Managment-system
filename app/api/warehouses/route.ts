import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Mock data - replace with database query
    const warehouses = [
      {
        id: "wh-1",
        name: "Main Store",
        code: "MS-001",
        type: "store",
        address: "NYC",
        isPrimary: true,
      },
      {
        id: "wh-2",
        name: "Branch 1",
        code: "BR-001",
        type: "store",
        address: "LA",
        isPrimary: false,
      },
    ]

    return NextResponse.json({ warehouses })
  } catch (error) {
    return NextResponse.json({ message: "Error fetching warehouses" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const warehouse = {
      id: `wh-${Math.random()}`,
      ...body,
      createdAt: new Date(),
    }

    return NextResponse.json(warehouse, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: "Error creating warehouse" }, { status: 500 })
  }
}
