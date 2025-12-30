import { createToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

// Mock user database - replace with real database
const DEMO_USERS = {
  "admin@example.com": {
    id: "user-1",
    email: "admin@example.com",
    password: "password123", // In production, use hashed passwords
    role: "admin",
    fullName: "Admin User",
  },
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const user = DEMO_USERS[email as keyof typeof DEMO_USERS]

    if (!user || user.password !== password) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    const token = await createToken(user.id, user.role)

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    })
  } catch (error) {
    return NextResponse.json({ message: "An error occurred" }, { status: 500 })
  }
}
