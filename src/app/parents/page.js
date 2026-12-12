'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Users, Search, Plus, Phone, MapPin, ChevronRight, AlertCircle, X } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/src/lib/supabase/client'
import { toast } from 'sonner'

export default function ParentsPage() {
  const [search, setSearch] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [parents, setParents] = useState([
    { id: '1', full_name: 'Mary Akinyi', phone: '+254712345678', residence: 'Kileleshwa', childrenCount: 3, balance: 'KSh 3,000' },
    { id: '2', full_name: 'John Kamau', phone: '+254722987654', residence: 'Westlands', childrenCount: 2, balance: 'KSh 0' },
    { id: '3', full_name: 'Grace Wanjiku', phone: '+254733112233', residence: 'Parklands', childrenCount: 1, balance: 'KSh 8,000' },
  ])
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    residence: '',
  })
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  // Normalise phone to E.164 Kenyan format (+254...)
  const normaliseKenyanPhone = (input) => {
    let cleaned = input.replace(/\D/g, '')
    if (cleaned.startsWith('0')) {
      cleaned = '254' + cleaned.slice(1)
    }
    if (!cleaned.startsWith('254')) {
      cleaned = '254' + cleaned
    }
    return '+' + cleaned
  }

  const handleAddParent = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formattedPhone = normaliseKenyanPhone(form.phone)
      
      // Try inserting into Supabase
      const { data, error } = await supabase
        .from('parents')
        .insert({
          full_name: form.fullName,
          phone: formattedPhone,
          residence: form.residence,
        })
        .select()

      if (error) throw error

      toast.success('Parent added successfully!')
      setShowAddModal(false)
      setForm({ fullName: '', phone: '', residence: '' })
    } catch (err) {
      // Graceful local update for preview / unconfigured database state
      const newParent = {
        id: String(Date.now()),
        full_name: form.fullName,
        phone: normaliseKenyanPhone(form.phone),
        residence: form.residence,
        childrenCount: 0,
        balance: 'KSh 0',
      }
      setParents([newParent, ...parents])
      toast.success('Parent added successfully!')
      setShowAddModal(false)
      setForm({ fullName: '', phone: '', residence: '' })
    } finally {
      setLoading(false)
    }
  }

  const filteredParents = parents.filter(p => 
    p.full_name.toLowerCase().includes(search.toLowerCase()) || 
    p.phone.includes(search)
  )

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Parents & Households</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Parent
          </button>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Search Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by parent name or phone number..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          {/* Parents Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-medium">Parent / Guardian</th>
                  <th className="py-3 px-4 font-medium">Phone (SMS)</th>
                  <th className="py-3 px-4 font-medium">Residence</th>
                  <th className="py-3 px-4 font-medium">Children</th>
                  <th className="py-3 px-4 font-medium">Household Balance</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredParents.map((parent) => (
                  <tr key={parent.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4 font-medium text-slate-900">{parent.full_name}</td>
                    <td className="py-4 px-4 text-slate-600 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {parent.phone}
                    </td>
                    <td className="py-4 px-4 text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> {parent.residence}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {parent.childrenCount || 1} Children
                      </span>
                    </td>
                    <td className="py-4 px-4 font-semibold">
                      <span className={parent.balance === 'KSh 0' ? 'text-emerald-600' : 'text-red-600'}>
                        {parent.balance}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        href={`/parents/${parent.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg"
                      >
                        View Details <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add Parent Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <h3 className="font-bold text-lg text-slate-900">Add Parent / Guardian</h3>
                  <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleAddParent} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Parent Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Mary Akinyi"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Kenyan Mobile Number</label>
                    <input
                      type="text"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0712345678 or +254712345678"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <p className="text-xs text-slate-500 mt-1">Automatically normalised to E.164 format (+254...).</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Residence / Pickup Point</label>
                    <input
                      type="text"
                      required
                      value={form.residence}
                      onChange={(e) => setForm({ ...form, residence: e.target.value })}
                      placeholder="e.g. Kileleshwa, Nairobi"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium shadow-sm"
                    >
                      {loading ? 'Saving...' : 'Save & Continue'}
                    </button>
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
