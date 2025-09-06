import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, amount, due, members, shares } = body

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Create mock split object
    const split = {
      id: `split_${Date.now()}`,
      name,
      amount,
      due,
      members,
      shares,
      createdAt: new Date().toISOString(),
      status: 'active',
      upiRequestId: `UPI${Math.floor(Math.random() * 1000000)}`
    }

    return NextResponse.json({
      success: true,
      split,
      message: 'Split created successfully',
      upiRequest: `upi://pay?pa=productscope@upi&pn=ProductScope&tr=${split.upiRequestId}&am=${amount}&cu=INR&tn=${encodeURIComponent(name)}`
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create split' },
      { status: 500 }
    )
  }
}

