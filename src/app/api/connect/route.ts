import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { provider } = body

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock successful connection
    const mockAccountId = `****${Math.floor(Math.random() * 9000) + 1000}`
    
    return NextResponse.json({
      success: true,
      accountId: mockAccountId,
      provider: provider,
      connectedAt: new Date().toISOString(),
      message: 'Account connected successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to connect account' },
      { status: 500 }
    )
  }
}

