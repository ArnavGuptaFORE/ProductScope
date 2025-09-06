import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { personaId, snapshot, message, rating } = body

    // Log feedback to server console (in real app, would save to database)
    console.log('=== PRODUCTSCOPE FEEDBACK ===')
    console.log('Timestamp:', new Date().toISOString())
    console.log('Persona ID:', personaId)
    console.log('Rating:', rating)
    console.log('Message:', message)
    console.log('Snapshot:', snapshot)
    console.log('============================')

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 300))

    return NextResponse.json({
      success: true,
      feedbackId: `feedback_${Date.now()}`,
      message: 'Thank you for your feedback! We\'ll use it to improve ProductScope.',
      submittedAt: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to submit feedback' },
      { status: 500 }
    )
  }
}

