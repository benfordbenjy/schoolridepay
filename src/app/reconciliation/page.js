'use client'

import Navigation from '@/components/Navigation'
import { Inbox, CheckCircle2, XCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function ReconciliationPage() {
  const unmatchedItems = [
    { id: '1', receipt: 'RC4567890', amount: 'KSh 8,000', senderPhone: '+254 733 112233', senderName: 'Grace Wanjiku', time: '10 mins ago', suggestedParent: 'Grace Wanjiku' },
    { id: '2', receipt: 'RC4567891', amount: 'KSh 12,000', senderPhone: '+254 744 556677', senderName: 'Unknown Sender', time: '1 hour ago', suggestedParent: 'No match found' },
  ]

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Till Reconciliation Inbox</h1>
          <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            3 Unmatched Receipts
          </span>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="space-y-4">
            {unmatchedItems.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-slate-900">{item.receipt}</span>
                    <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">{item.amount}</span>
                    <span className="text-xs text-slate-400">{item.time}</span>
                  </div>
                  <p className="text-sm text-slate-700">Sender: <span className="font-medium">{item.senderName}</span> ({item.senderPhone})</p>
                  <p className="text-xs text-blue-600 font-medium">Suggested Household Match: {item.suggestedParent}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toast.success(`Receipt ${item.receipt} matched and recorded!`)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-4 py-2 rounded-xl shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Confirm Match
                  </button>
                  <button
                    onClick={() => toast.info(`Receipt ${item.receipt} ignored.`)}
                    className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium px-4 py-2 rounded-xl"
                  >
                    Ignore
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
