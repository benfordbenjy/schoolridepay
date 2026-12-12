'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { 
  Wallet, 
  TrendingUp, 
  AlertCircle, 
  Inbox, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Users,
  Bus
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const [term, setTerm] = useState('Term 1 2027')

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-slate-900">Operator Dashboard</h1>
            <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full hidden sm:inline">
              Till #543210 (Alpha Transporters)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="bg-slate-100 border border-slate-300 text-slate-800 text-sm rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option>Term 1 2027</option>
              <option>Term 3 2026</option>
              <option>Term 2 2026</option>
            </select>
          </div>
        </header>

        {/* Database Status Notice */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
          <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 rounded-xl text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <span className="font-semibold">Database Status: Awaiting Supabase Setup.</span> Showing sample operational metrics. Execute migration in Supabase SQL Editor to activate live persistence.
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-500">Total Term Billed</span>
                <div className="bg-blue-50 text-blue-600 p-2 rounded-xl">
                  <Wallet className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">KSh 320,000</p>
              <p className="text-xs text-slate-500 mt-1">35 active student invoices</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-500">Confirmed Collections</span>
                <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-emerald-600">KSh 245,000</p>
              <p className="text-xs text-slate-500 mt-1">76.5% collection rate</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-500">Outstanding Arrears</span>
                <div className="bg-red-50 text-red-600 p-2 rounded-xl">
                  <AlertCircle className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-red-600">KSh 75,000</p>
              <p className="text-xs text-slate-500 mt-1">8 households with balance</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-500">Unmatched Till Inbox</span>
                <div className="bg-amber-50 text-amber-600 p-2 rounded-xl">
                  <Inbox className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-amber-600">3 Items</p>
              <Link href="/reconciliation" className="text-xs text-emerald-600 font-medium hover:underline mt-1 inline-flex items-center gap-1">
                Reconcile Till payments <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Quick Actions & Status Cards */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-1">
              <h3 className="font-bold text-base text-slate-900 mb-4">Prominent Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/payments"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium p-3 rounded-xl shadow-sm flex items-center justify-between transition-colors text-sm"
                >
                  <span>Record Payment & Sibling Split</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/reconciliation"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium p-3 rounded-xl shadow-sm flex items-center justify-between transition-colors text-sm"
                >
                  <span>Till Inbox Reconciliation (3)</span>
                  <Inbox className="w-4 h-4" />
                </Link>
                <Link
                  href="/sms"
                  className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium p-3 rounded-xl shadow-sm flex items-center justify-between transition-colors text-sm"
                >
                  <span>Send Balance Reminders (SMS)</span>
                  <Users className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Recent Payment Activity */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base text-slate-900">Recent Payment Ledger</h3>
                <Link href="/payments" className="text-xs text-emerald-600 font-medium hover:underline">
                  View all payments
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="pb-3 font-medium">Receipt / Ref</th>
                      <th className="pb-3 font-medium">Parent / Household</th>
                      <th className="pb-3 font-medium">Amount</th>
                      <th className="pb-3 font-medium">Method</th>
                      <th className="pb-3 font-medium">Time (EAT)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 font-mono text-xs text-slate-700">RC12345678</td>
                      <td className="py-3 font-medium text-slate-900">Mary Akinyi (3 kids)</td>
                      <td className="py-3 font-semibold text-emerald-600">KSh 15,000</td>
                      <td className="py-3 text-slate-600">M-Pesa Till</td>
                      <td className="py-3 text-slate-500 text-xs">Today, 08:30 AM</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-mono text-xs text-slate-700">RC87654321</td>
                      <td className="py-3 font-medium text-slate-900">John Kamau (2 kids)</td>
                      <td className="py-3 font-semibold text-emerald-600">KSh 10,000</td>
                      <td className="py-3 text-slate-600">M-Pesa Till</td>
                      <td className="py-3 text-slate-500 text-xs">Yesterday, 04:15 PM</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-mono text-xs text-slate-700">CSH-9921</td>
                      <td className="py-3 font-medium text-slate-900">Grace Wanjiku (1 kid)</td>
                      <td className="py-3 font-semibold text-emerald-600">KSh 8,000</td>
                      <td className="py-3 text-slate-600">Manual Cash</td>
                      <td className="py-3 text-slate-500 text-xs">10 Dec, 10:00 AM</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
