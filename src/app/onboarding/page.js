'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bus, CreditCard, CheckCircle2 } from 'lucide-react'
import { createClient } from '@/src/lib/supabase/client'
import { toast } from 'sonner'

export default function OnboardingPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    businessName: 'Alpha Transporters',
    phone: '+254712345678',
    tillNumber: '543210',
    region: 'Nairobi / Westlands',
    smsSenderId: 'SCHOOLRIDE',
  })
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      if (userError || !user) throw new Error('Not authenticated')

      // Insert workspace / operator
      const { data: operator, error: opError } = await supabase
        .from('operators')
        .insert({
          name: form.businessName,
          phone: form.phone,
          email: user.email,
          till_number: form.till_number,
        })
        .select()
        .single()

      if (opError) throw opError

      // Link operator member
      const { error: memError } = await supabase
        .from('operator_members')
        .insert({
          workspace_id: operator.id,
          user_id: user.id,
          role: 'owner',
        })

      if (memError) throw memError

      toast.success('Workspace & Till configured successfully!')
      router.push('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Failed to configure workspace (ensure Supabase migration is executed).')
      // Fallback redirect for previewing when Supabase DB is not yet set up
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="bg-emerald-600 p-3 rounded-2xl text-white w-fit mx-auto shadow-sm mb-4">
            <Bus className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Workspace & M-Pesa Till Setup</h1>
          <p className="text-sm text-slate-600 mt-2">Configure your transport business details for termly fee collection.</p>
        </div>

        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-2xl">
          <form className="space-y-6" onSubmit={handleSave}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Business / Transport Name</label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                className="block w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Operator Contact Phone</label>
              <input
                type="text"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="block w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">M-Pesa Buy Goods Till Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <CreditCard className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={form.tillNumber}
                  onChange={(e) => setForm({ ...form, tillNumber: e.target.value })}
                  placeholder="e.g. 543210"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">Note: Never enter or store your M-Pesa PIN or operator password.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Operating Region</label>
                <input
                  type="text"
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value })}
                  className="block w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">SMS Sender ID</label>
                <input
                  type="text"
                  value={form.smsSenderId}
                  onChange={(e) => setForm({ ...form, smsSenderId: e.target.value })}
                  className="block w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              {loading ? 'Saving...' : 'Complete Setup & Launch Dashboard'} <CheckCircle2 className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
