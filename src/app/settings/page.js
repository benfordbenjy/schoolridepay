'use client'

import Navigation from '@/components/Navigation'
import { Settings, Shield, Building2 } from 'lucide-react'
import { toast } from 'sonner'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Settings & Till Configuration</h1>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6 text-emerald-600" />
              <h3 className="font-bold text-lg text-slate-900">Alpha Transporters Workspace</h3>
            </div>
            <p className="text-sm text-slate-600">
              M-Pesa Buy Goods Till Number: <span className="font-mono font-bold text-slate-900">543210</span>
            </p>
            <button
              onClick={() => toast.success('Settings updated successfully!')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
