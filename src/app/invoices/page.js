'use client'

import Navigation from '@/components/Navigation'
import { Receipt, Filter } from 'lucide-react'

export default function InvoicesPage() {
  const invoices = [
    { id: 'INV-101', child: 'Junior Akinyi', parent: 'Mary Akinyi', amount: 'KSh 10,000', balance: 'KSh 0', status: 'Paid' },
    { id: 'INV-102', child: 'Brenda Akinyi', parent: 'Mary Akinyi', amount: 'KSh 8,000', balance: 'KSh 3,000', status: 'Partial' },
    { id: 'INV-103', child: 'Brian Akinyi', parent: 'Mary Akinyi', amount: 'KSh 12,000', balance: 'KSh 12,000', status: 'Unpaid' },
  ]

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Term Invoices & Arrears</h1>
          <div className="flex items-center gap-2">
            <button className="bg-white border border-slate-300 text-slate-700 text-sm font-medium px-3 py-1.5 rounded-xl flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter Status
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-medium">Invoice #</th>
                  <th className="py-3 px-4 font-medium">Student Name</th>
                  <th className="py-3 px-4 font-medium">Parent</th>
                  <th className="py-3 px-4 font-medium">Term Charge</th>
                  <th className="py-3 px-4 font-medium">Balance Due</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="py-4 px-4 font-mono text-xs text-slate-700">{inv.id}</td>
                    <td className="py-4 px-4 font-medium text-slate-900">{inv.child}</td>
                    <td className="py-4 px-4 text-slate-600">{inv.parent}</td>
                    <td className="py-4 px-4 font-semibold">{inv.amount}</td>
                    <td className="py-4 px-4 font-semibold text-red-600">{inv.balance}</td>
                    <td className="py-4 px-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' :
                        inv.status === 'Partial' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
