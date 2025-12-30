import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { sku } = await request.json()

    // Generate a simple barcode (in production, use a barcode library)
    const barcode = Math.random().toString().slice(2, 15).padEnd(13, "0")

    return NextResponse.json({
      barcode,
      sku,
      format: "CODE128",
    })
  } catch (error) {
    return NextResponse.json({ message: "Error generating barcode" }, { status: 500 })
  }
}
