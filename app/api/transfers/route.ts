import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")
    const warehouseId = searchParams.get("warehouseId")

    // Mock data - replace with database query
    const transfers = [
      {
        id: "xfer-1",
        transferNumber: "ST-2024-001",
        fromWarehouseId: "wh-1",
        toWarehouseId: "wh-2",
        status: "pending",
        reason: "Stock balancing",
        createdAt: new Date("2024-01-15"),
      },
    ]

    return NextResponse.json({
      transfers,
      total: transfers.length,
    })
  } catch (error) {
    return NextResponse.json({ message: "Error fetching transfers" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.fromWarehouseId || !body.toWarehouseId || !body.lines) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    // Create transfer in database
    const transfer = {
      id: `xfer-${Math.random()}`,
      transferNumber: `ST-${Date.now()}`,
      fromWarehouseId: body.fromWarehouseId,
      toWarehouseId: body.toWarehouseId,
      status: "pending",
      reason: body.reason,
      lines: body.lines,
      createdAt: new Date(),
    }

    return NextResponse.json(transfer, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: "Error creating transfer" }, { status: 500 })
  }
}
