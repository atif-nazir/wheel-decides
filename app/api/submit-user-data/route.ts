import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, instaHandle, country } = body

    // Validate required fields
    if (!name || !instaHandle || !country) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // TODO: Add MongoDB integration here
    // For now, we'll just log the data
    console.log("User data received:", {
      name,
      instaHandle: instaHandle.startsWith("@") ? instaHandle : `@${instaHandle}`,
      country,
      timestamp: new Date().toISOString(),
    })

    // Simulate database save
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({ message: "Data submitted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error processing form submission:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
