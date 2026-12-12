'use client'

import Navigation from '@/components/Navigation'
import { GraduationCap, Search, Plus } from 'lucide-react'

export default function ChildrenPage() {
  const sampleChildren = [
    { id: '1', name: 'Junior Akinyi', parent: 'Mary Akinyi', school: 'Westlands Primary', grade: 'Grade 3', route: 'Westlands Route A', status: 'Paid' },
    { id: '2', name: 'Brenda Akinyi', parent: 'Mary Akinyi', school: 'Westlands Primary', grade: 'Grade 5', route: 'Westlands Route A', status: 'Partial' },
    { id: '3', name: 'Brian Akinyi', parent: 'Mary Akinyi', school: 'Strathmore School', grade: 'Form 2', route: 'Lavington Express', status: 'Pending' },
    { id: '4', name: 'Amani Kamau', parent: 'John Kamau', school: 'Braeburn School', grade: 'Grade 4', route: 'Kileleshwa Run', status: 'Paid' },
  ]

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-xl font-bold text-slate-900">Student Directory</h1>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Student
          </button>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-medium">Student Name</th>
                  <th className="py-3 px-4 font-medium">Parent / Guardian</th>
                  <th className="py-3 px-4 font-medium">School</th>
                  <th className="py-3 px-4 font-medium">Grade</th>
                  <th className="py-3 px-4 font-medium">Transport Route</th>
                  <th className="py-3 px-4 font-medium">Invoice Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sampleChildren.map((child) => (
                  <tr key={child.id} className="hover:bg-slate-50">
                    <td className="py-4 px-4 font-medium text-slate-900 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-emerald-600" /> {child.name}
                    </td>
                    <td className="py-4 px-4 text-slate-600">{child.parent}</td>
                    <td className="py-4 px-4 text-slate-600">{child.school}</td>
                    <td className="py-4 px-4 text-slate-600">{child.grade}</td>
                    <td className="py-4 px-4 text-slate-600">{child.route}</td>
                    <td className="py-4 px-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        child.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' :
                        child.status === 'Partial' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {child.status}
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
