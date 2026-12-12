'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Navigation from '@/src/components/Navigation'
import { FileText, Printer, Download, ArrowLeft, Building2, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'

export default function ParentStatementPage() {
  const params = useParams()
  const parentId = params?.parentId

  // Sample data simulating consolidated household statement for Mary Akinyi (3 children)
  const statement = {
    parentName: 'Mary Akinyi',
    phone: '+254 712 345678',
    residence: 'Kileleshwa, Nairobi',
    term: 'Term 1 2027',
    dateGenerated: '12 Dec 2026',
    children: [
      { name: 'Junior Akinyi', grade: 'Grade 3', invoiceRef: 'INV-101', charge: 10000, allocated: 10000, balance: 0, status: 'Paid' },
      { name: 'Brenda Akinyi', grade: 'Grade 5', invoiceRef: 'INV-102', charge: 8000, allocated: 5000, balance: 3000, status: 'Partial' },
      { name: 'Brian Akinyi', grade: 'Form 2', invoiceRef: 'INV-103', charge: 12000, allocated: 0, balance: 12000, status: 'Unpaid' },
    ],
    payments: [
      { receipt: 'RC999888', method: 'M-Pesa Till', date: 'Today, 09:15 AM', amount: 15000, note: 'Sibling payment split across Junior (10k) & Brenda (5k)' }
    ]
  }

  const totalBilled = statement.children.reduce((acc, c) => acc + c.charge, 0)
  const totalAllocated = statement.children.reduce((acc, c) => acc + c.allocated, 0)
  const totalBalance = statement.children.reduce((acc, c) => acc + c.balance, 0)

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40 print:hidden">
          <div className="flex items-center gap-3">
            <Link href={`/parents/${parentId}`} className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">Consolidated Household Statement</h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4" /> Print Statement
            </button>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          {/* Printable Statement Card */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-6">
              <div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-lg mb-1">
                  <Building2 className="w-5 h-5" /> Alpha Transporters (Till #543210)
                </div>
                <p className="text-xs text-slate-500">School-Transport Fee Collection & Reconciliation</p>
              </div>
              <div className="text-right">
                <h2 className="text-xl font-bold text-slate-900">STATEMENT OF ACCOUNT</h2>
                <p className="text-xs text-slate-500">Term: {statement.term}</p>
                <p className="text-xs text-slate-500">Generated: {statement.dateGenerated}</p>
              </div>
            </div>

            {/* Parent Info */}
            <div className="bg-slate-50 p-4 rounded-xl grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Parent / Guardian</p>
                <p className="font-bold text-slate-900 text-base">{statement.parentName}</p>
                <p className="text-slate-600 flex items-center gap-1 mt-1"><Phone className="w-3.5 h-3.5" /> {statement.phone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Pickup Residence</p>
                <p className="font-medium text-slate-800">{statement.residence}</p>
              </div>
            </div>

            {/* Children & Invoice Breakdown */}
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Children & Term Charges</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase">
                      <th className="py-2.5 px-3 font-medium">Student Name</th>
                      <th className="py-2.5 px-3 font-medium">Grade / Route</th>
                      <th className="py-2.5 px-3 font-medium text-right">Term Charge</th>
                      <th className="py-2.5 px-3 font-medium text-right">Allocated</th>
                      <th className="py-2.5 px-3 font-medium text-right">Balance Due</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {statement.children.map((child, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-3 font-medium text-slate-900">{child.name}</td>
                        <td className="py-3 px-3 text-slate-600">{child.grade}</td>
                        <td className="py-3 px-3 text-right font-medium">KSh {child.charge.toLocaleString()}</td>
                        <td className="py-3 px-3 text-right font-medium text-emerald-600">KSh {child.allocated.toLocaleString()}</td>
                        <td className="py-3 px-3 text-right font-bold text-red-600">KSh {child.balance.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-slate-200 font-bold text-slate-900">
                      <td colSpan={2} className="py-3 px-3 text-right">Household Totals:</td>
                      <td className="py-3 px-3 text-right">KSh {totalBilled.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right text-emerald-600">KSh {totalAllocated.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right text-red-600">KSh {totalBalance.toLocaleString()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Payment History */}
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Payments Received</h3>
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm">
                {statement.payments.map((p, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-slate-200 pb-2 last:border-0 last:pb-0">
                    <div>
                      <p className="font-mono font-bold text-xs text-slate-800">{p.receipt} ({p.method})</p>
                      <p className="text-xs text-slate-500">{p.note}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">KSh {p.amount.toLocaleString()}</p>
                      <p className="text-xs text-slate-400">{p.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Note */}
            <div className="border-t border-slate-200 pt-6 text-center text-xs text-slate-500 space-y-1">
              <p className="font-medium text-slate-700">Thank you for prompt transport fee payments.</p>
              <p>For payment queries or M-Pesa Till confirmation, contact Alpha Transporters via operator phone.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
