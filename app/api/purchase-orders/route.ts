import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")

    // Mock data - replace with database query
    const orders = [
      {
        id: "po-1",
        poNumber: "PO-2024-001",
        supplierId: "sup-1",
        warehouseId: "wh-1",
        status: "draft",
        totalAmount: 2500.0,
        createdAt: new Date(),
      },
    ]

    return NextResponse.json({ orders })
  } catch (error) {
    return NextResponse.json({ message: "Error fetching purchase orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.supplierId || !body.warehouseId || !body.lines) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    const po = {
      id: `po-${Math.random()}`,
      poNumber: `PO-${Date.now()}`,
      supplierId: body.supplierId,
      warehouseId: body.warehouseId,
      status: "draft",
      totalAmount: body.lines.reduce((sum: number, line: any) => sum + line.total, 0),
      lines: body.lines,
      createdAt: new Date(),
    }

    return NextResponse.json(po, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: "Error creating purchase order" }, { status: 500 })
  }
}
