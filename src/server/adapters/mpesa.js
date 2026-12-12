// Server-only M-Pesa Daraja Adapter (Sandbox & Production Support)

export async function getDarajaAccessToken() {
  const consumerKey = process.env.MPESA_CONSUMER_KEY
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET
  const environment = process.env.MPESA_ENV || 'sandbox'

  if (!consumerKey || !consumerSecret) {
    console.log('[DARAJA] Credentials not configured. Running in MOCK/Sandbox fallback mode.')
    return 'mock_access_token_12345'
  }

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64')
  const baseUrl = environment === 'production' 
    ? 'https://api.safaricom.co.ke' 
    : 'https://sandbox.safaricom.co.ke'

  const res = await fetch(`${baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: {
      Authorization: `Basic ${auth}`,
    },
  })

  if (!res.ok) {
    throw new Error('Failed to generate Safaricom Daraja access token.')
  }

  const data = await res.json()
  return data.access_token
}

export async function initiateStkPush({ phone, amount, accountReference, transactionDesc }) {
  const token = await getDarajaAccessToken()
  const environment = process.env.MPESA_ENV || 'sandbox'
  const baseUrl = environment === 'production' 
    ? 'https://api.safaricom.co.ke' 
    : 'https://sandbox.safaricom.co.ke'

  const shortcode = process.env.MPESA_SHORTCODE || '174379'
  const passkey = process.env.MPESA_PASSKEY || 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919'
  const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14)
  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64')

  const payload = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerBuyGoodsOnline',
    Amount: Math.round(amount),
    PartyA: phone,
    PartyB: shortcode,
    PhoneNumber: phone,
    CallBackURL: `${process.env.NEXT_PUBLIC_APP_URL || 'https://schoolride-pay.co.ke'}/api/mpesa/stk-callback`,
    AccountReference: accountReference,
    TransactionDesc: transactionDesc,
  }

  if (token.startsWith('mock_access_token')) {
    console.log('[DARAJA MOCK] STK Push simulated for phone:', phone, 'Amount:', amount)
    return {
      success: true,
      checkoutRequestId: `ws_CO_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      responseCode: '0',
      customerMessage: 'Success. Request accepted for processing',
    }
  }

  const res = await fetch(`${baseUrl}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await res.json()
  return {
    success: res.ok && data.ResponseCode === '0',
    checkoutRequestId: data.CheckoutRequestID,
    responseCode: data.ResponseCode,
    customerMessage: data.CustomerMessage,
  }
}
