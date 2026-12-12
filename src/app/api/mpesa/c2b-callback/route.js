import { NextResponse } from 'next/server'
import { createClient } from '@/src/lib/supabase/server'

// M-Pesa C2B Buy Goods Transaction Inbox Webhook Callback
export async function POST(request) {
  try {
    const body = await request.json()
    console.log('[M-PESA C2B CALLBACK RECEIVED]:', JSON.stringify(body))

    // Safaricom C2B Confirmation payload fields
    const transactionId = body.TransID || body.transactionId || `TRX-${Date.now()}`
    const mpesaReceipt = body.TransID || body.mpesaReceipt || `RC-${Math.floor(100000 + Math.random() * 900000)}`
    const amount = Number(body.TransAmount || body.amount || 0)
    const senderPhone = body.MSISDN || body.senderPhone || ''
    const senderName = `${body.FirstName || ''} ${body.LastName || ''}`.trim() || 'M-Pesa Payer'
    const transacted_at = body.TransTime ? new Date() : new Date()

    const supabase = await createClient()

    // Store in Till Inbox awaiting operator review & reconciliation
    const { error } = await supabase.from('till_inbox').insert({
      workspace_id: body.workspaceId || '11111111-1111-1111-1111-111111111111', // Default workspace fallback for sandbox
      transaction_id: transactionId,
      mpesa_receipt: mpesaReceipt,
      amount: amount,
      sender_phone: senderPhone,
      sender_name: senderName,
      transacted_at: transacted_at,
      status: 'unmatched',
    })

    if (error && !error.message.includes('unique constraint')) {
      console.error('[C2B WEBHOOK ERROR]:', error.message)
    }

    // Acknowledge Safaricom Daraja callback with success result code 0
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Accepted successfully',
    })
  } catch (err) {
    console.error('[C2B WEBHOOK EXCEPTION]:', err)
    return NextResponse.json({
      ResultCode: 1,
      ResultDesc: err.message,
    }, { status: 400 })
  }
}
