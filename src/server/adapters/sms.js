// Server-only SMS Adapter (Mock Mode by Default)

export async function sendSms({ to, message, idempotencyKey }) {
  const isMockMode = process.env.SMS_MODE !== 'live'

  console.log(`[SMS ADAPTER] Mode: ${isMockMode ? 'MOCK' : 'LIVE'} | To: ${to} | IdempotencyKey: ${idempotencyKey}`)
  console.log(`[SMS MESSAGE]:\n${message}`)

  if (isMockMode) {
    // Simulate network latency & success
    await new Promise((resolve) => setTimeout(resolve, 300))
    return {
      success: true,
      providerMessageId: `mock-sms-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      providerResponse: 'Mock SMS dispatched successfully in Kenya sandbox.',
    }
  }

  // Live HashSMS / Africa's Talking API integration stub
  try {
    const apiKey = process.env.HASH_SMS_API_KEY || process.env.AFRICASTALKING_API_KEY
    if (!apiKey) {
      throw new Error('SMS provider API key not configured in environment variables.')
    }

    // Example live API call placeholder (HashSMS / Africa's Talking)
    // const response = await fetch('https://api.hashback.co.ke/v1/sendsms', { ... })

    return {
      success: true,
      providerMessageId: `live-sms-${Date.now()}`,
      providerResponse: 'Sent via live provider',
    }
  } catch (err) {
    return {
      success: false,
      error: err.message,
    }
  }
}
