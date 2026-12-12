'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { Wallet, Plus, CheckCircle2, Split } from 'lucide-react'
import { toast } from 'sonner'

export default function PaymentsPage() {
  const [showModal, setShowModal] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    toast.success('Payment recorded and sibling split allocations saved successfully!')
    setShowModal(false)
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Payments & Sibling Allocations</h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Record Payment
          </button>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-medium">Receipt Ref</th>
                  <th className="py-3 px-4 font-medium">Parent / Household</th>
                  <th className="py-3 px-4 font-medium">Amount Received</th>
                  <th className="py-3 px-4 font-medium">Method</th>
                  <th className="py-3 px-4 font-medium">Allocations</th>
                  <th className="py-3 px-4 font-medium">Timestamp (EAT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-4 px-4 font-mono text-xs text-slate-700">RC999888</td>
                  <td className="py-4 px-4 font-medium text-slate-900">Mary Akinyi</td>
                  <td className="py-4 px-4 font-semibold text-emerald-600">KSh 15,000</td>
                  <td className="py-4 px-4 text-slate-600">M-Pesa Till</td>
                  <td className="py-4 px-4">
                    <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 w-fit">
                      <Split className="w-3 h-3" /> 2 Children (KSh 10k + 5k)
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-500 text-xs">Today, 09:15 AM</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Sibling Allocation Modal Simulation */}
          {showModal && (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <h3 className="font-bold text-lg text-slate-900">Record Payment & Sibling Split</h3>
                  <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 text-sm">✕</button>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Select Parent / Household</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white">
                      <option>Mary Akinyi (3 children)</option>
                      <option>John Kamau (2 children)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Total Payment (KSh)</label>
                      <input type="number" defaultValue={15000} className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">M-Pesa Receipt Ref</label>
                      <input type="text" defaultValue="RC999888" className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-mono" />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                    <p className="text-xs font-semibold text-slate-700 uppercase">Sibling Invoice Allocations</p>
                    <div className="flex items-center justify-between text-sm">
                      <span>Junior Akinyi (Inv #101 - Due 10,000)</span>
                      <input type="number" defaultValue={10000} className="w-28 px-2 py-1 border border-slate-300 rounded-lg text-right text-sm" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Brenda Akinyi (Inv #102 - Due 8,000)</span>
                      <input type="number" defaultValue={5000} className="w-28 px-2 py-1 border border-slate-300 rounded-lg text-right text-sm" />
                    </div>
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span>Brian Akinyi (Inv #103 - Due 12,000)</span>
                      <input type="number" defaultValue={0} className="w-28 px-2 py-1 border border-slate-300 rounded-lg text-right text-sm" />
                    </div>
                    <div className="border-t border-slate-200 pt-2 flex justify-between text-xs font-semibold">
                      <span>Remaining Unallocated: KSh 0</span>
                      <span className="text-emerald-600">Reconciled Perfectly</span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium shadow-sm">Save & Allocate Payment</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
