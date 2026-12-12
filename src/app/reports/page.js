'use client'

import { useState } from 'react'
import Navigation from '@/src/components/Navigation'
import { FileText, Download, Printer, Filter } from 'lucide-react'
import { toast } from 'sonner'

export default function ReportsPage() {
  const [reportType, setReportType] = useState('collection')

  const handleExportCSV = () => {
    toast.success('CSV report exported successfully!')
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Financial Reports & Statements</h1>
          <div className="flex gap-2">
            <button
              onClick={handleExportCSV}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Report Type Selector */}
          <div className="flex gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-fit">
            <button
              onClick={() => setReportType('collection')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                reportType === 'collection' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Term Collection Summary
            </button>
            <button
              onClick={() => setReportType('arrears')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                reportType === 'arrears' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Outstanding Arrears by Household
            </button>
            <button
              onClick={() => setReportType('ledger')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                reportType === 'ledger' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Payment Ledger History
            </button>
          </div>

          {/* Report Content Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900">
              {reportType === 'collection' && 'Term 1 2027 Collection Summary'}
              {reportType === 'arrears' && 'Household Outstanding Balances'}
              {reportType === 'ledger' && 'Confirmed Payment Ledger'}
            </h3>

            <div className="overflow-x-auto">
              {reportType === 'collection' && (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase">
                      <th className="py-3 px-4 font-medium">Route / Zone</th>
                      <th className="py-3 px-4 font-medium">Enrolled Students</th>
                      <th className="py-3 px-4 font-medium">Total Billed</th>
                      <th className="py-3 px-4 font-medium">Collected</th>
                      <th className="py-3 px-4 font-medium">Collection %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 px-4 font-medium">Westlands Route A</td>
                      <td className="py-3 px-4">15</td>
                      <td className="py-3 px-4">KSh 150,000</td>
                      <td className="py-3 px-4 text-emerald-600 font-semibold">KSh 120,000</td>
                      <td className="py-3 px-4 font-bold">80.0%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">Kileleshwa Run</td>
                      <td className="py-3 px-4">12</td>
                      <td className="py-3 px-4">KSh 120,000</td>
                      <td className="py-3 px-4 text-emerald-600 font-semibold">KSh 95,000</td>
                      <td className="py-3 px-4 font-bold">79.1%</td>
                    </tr>
                  </tbody>
                </table>
              )}

              {reportType === 'arrears' && (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase">
                      <th className="py-3 px-4 font-medium">Parent / Guardian</th>
                      <th className="py-3 px-4 font-medium">Phone</th>
                      <th className="py-3 px-4 font-medium">Children Count</th>
                      <th className="py-3 px-4 font-medium text-red-600">Arrears Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 px-4 font-medium">Mary Akinyi</td>
                      <td className="py-3 px-4">+254 712 345678</td>
                      <td className="py-3 px-4">3 Children</td>
                      <td className="py-3 px-4 font-bold text-red-600">KSh 15,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">Grace Wanjiku</td>
                      <td className="py-3 px-4">+254 733 112233</td>
                      <td className="py-3 px-4">1 Child</td>
                      <td className="py-3 px-4 font-bold text-red-600">KSh 8,000</td>
                    </tr>
                  </tbody>
                </table>
              )}

              {reportType === 'ledger' && (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase">
                      <th className="py-3 px-4 font-medium">Receipt Ref</th>
                      <th className="py-3 px-4 font-medium">Parent</th>
                      <th className="py-3 px-4 font-medium">Amount</th>
                      <th className="py-3 px-4 font-medium">Method</th>
                      <th className="py-3 px-4 font-medium">Date (EAT)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 px-4 font-mono text-xs">RC999888</td>
                      <td className="py-3 px-4 font-medium">Mary Akinyi</td>
                      <td className="py-3 px-4 font-semibold text-emerald-600">KSh 15,000</td>
                      <td className="py-3 px-4">M-Pesa Till</td>
                      <td className="py-3 px-4 text-slate-500 text-xs">Today, 09:15 AM</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
