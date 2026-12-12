import { NextResponse } from 'next/server'
import { createClient } from '@/src/lib/supabase/server'

// M-Pesa STK Push Callback Route Handler
export async function POST(request) {
  try {
    const body = await request.json()
    console.log('[M-PESA STK CALLBACK RECEIVED]:', JSON.stringify(body))

    const stkCallback = body.Body?.stkCallback || body
    const resultCode = stkCallback.ResultCode
    const checkoutRequestId = stkCallback.CheckoutRequestID

    const supabase = await createClient()

    if (resultCode === 0) {
      // Successful payment callback
      const callbackMetadata = stkCallback.CallbackMetadata?.Item || []
      const amountItem = callbackMetadata.find(i => i.Name === 'Amount')
      const receiptItem = callbackMetadata.find(i => i.Name === 'MpesaReceiptNumber')
      const phoneItem = callbackMetadata.find(i => i.Name === 'PhoneNumber')

      const amount = amountItem?.Value || 0
      const mpesaReceipt = receiptItem?.Value || `STK-${Date.now()}`
      const phone = phoneItem?.Value || ''

      // Update stk_requests status
      await supabase
        .from('stk_requests')
        .update({ status: 'completed', result_desc: 'Payment completed successfully' })
        .eq('checkout_request_id', checkoutRequestId)

      // Also add to till_inbox for operator reconciliation / recording
      await supabase.from('till_inbox').insert({
        workspace_id: '11111111-1111-1111-1111-111111111111',
        transaction_id: mpesaReceipt,
        mpesa_receipt: mpesaReceipt,
        amount: amount,
        sender_phone: phone,
        sender_name: 'STK Payer',
        transacted_at: new Date(),
        status: 'matched',
      })
    } else {
      // Cancelled or failed
      await supabase
        .from('stk_requests')
        .update({ status: 'failed', result_desc: stkCallback.ResultDesc || 'Transaction cancelled or failed' })
        .eq('checkout_request_id', checkoutRequestId)
    }

    return NextResponse.json({ ResultCode: 0, ResultDesc: 'Success' })
  } catch (err) {
    console.error('[STK CALLBACK EXCEPTION]:', err)
    return NextResponse.json({ ResultCode: 1, ResultDesc: err.message }, { status: 400 })
  }
}
