'use client'

import Navigation from '@/components/Navigation'
import { CalendarDays, Plus, CheckCircle2 } from 'lucide-react'

export default function TermsPage() {
  const terms = [
    { id: '1', name: 'Term 1 2027', start: '06 Jan 2027', due: '20 Jan 2027', end: '05 Apr 2027', status: 'Active' },
    { id: '2', name: 'Term 3 2026', start: '01 Sep 2026', due: '15 Sep 2026', end: '25 Nov 2026', status: 'Closed' },
  ]

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">School Terms & Billing Setup</h1>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create New Term
          </button>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {terms.map((term) => (
              <div key={term.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                      <CalendarDays className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{term.name}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        term.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {term.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl">
                  <div>
                    <p className="text-slate-400">Start Date</p>
                    <p className="font-medium">{term.start}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Due Date</p>
                    <p className="font-medium">{term.due}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">End Date</p>
                    <p className="font-medium">{term.end}</p>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium px-4 py-2 rounded-xl">
                    Generate Invoices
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
