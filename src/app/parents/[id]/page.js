'use client'

import { useParams } from 'next/navigation'
import Navigation from '@/components/Navigation'
import { Users, GraduationCap, Phone, MapPin, ArrowLeft, Receipt, Wallet } from 'lucide-react'
import Link from 'next/link'

export default function ParentDetailPage() {
  const params = useParams()
  const parentId = params?.id

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <Link href="/parents" className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">Parent & Household Profile</h1>
          </div>
          <span className="bg-amber-50 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full">
            Awaiting Supabase Data Activation
          </span>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Parent Info Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Mary Akinyi</h2>
                <div className="flex items-center gap-4 text-sm text-slate-600 mt-1">
                  <span className="flex items-center gap-1"><Phone className="w-4 h-4 text-slate-400" /> +254 712 345678</span>
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-slate-400" /> Kileleshwa, Nairobi</span>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-right border border-slate-200">
                <p className="text-xs text-slate-500">Total Household Balance Due</p>
                <p className="text-xl font-bold text-red-600">KSh 3,000</p>
              </div>
            </div>
          </div>

          {/* Children in Household */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-emerald-600" /> Children in Household (3)
              </h3>
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3 py-2 rounded-xl">
                + Add Child to Parent
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900">Junior Akinyi</h4>
                <p className="text-xs text-slate-600">Westlands Primary • Grade 3</p>
                <p className="text-xs font-semibold text-emerald-600">Invoice #101: Paid (KSh 0 balance)</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900">Brenda Akinyi</h4>
                <p className="text-xs text-slate-600">Westlands Primary • Grade 5</p>
                <p className="text-xs font-semibold text-amber-600">Invoice #102: Partial (KSh 3,000 balance)</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900">Brian Akinyi</h4>
                <p className="text-xs text-slate-600">Strathmore School • Form 2</p>
                <p className="text-xs font-semibold text-emerald-600">Invoice #103: Paid (KSh 0 balance)</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
