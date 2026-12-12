'use client'

import { useState } from 'react'
import Navigation from '@/src/components/Navigation'
import { MessageSquareText, Send, Clock, ShieldCheck, CheckCircle2, AlertCircle, Play, Pause } from 'lucide-react'
import { toast } from 'sonner'

export default function SmsCentrePage() {
  const [activeTab, setActiveTab] = useState('templates')
  const [isAutomationActive, setIsAutomationActive] = useState(true)
  const [testPhone, setTestPhone] = useState('+254712345678')
  const [testMessage, setTestMessage] = useState('Dear Parent, transport balance for Term 1 2027 is KSh 3,000. Pay via Till 543210. - Alpha Transporters')
  const [sending, setSending] = useState(false)

  const [templates, setTemplates] = useState({
    termNotice: 'Dear [ParentName], transport fee notice for [TermName] for [ChildrenNames]. Total due: KSh [Balance]. Pay via M-Pesa Till 543210. - Alpha Transporters',
    reminder: 'Dear [ParentName], transport balance for [TermName] for [ChildrenNames] is KSh [Balance], due [DueDate]. Pay via Till 543210. - Alpha Transporters',
    receipt: 'Dear [ParentName], received KSh [Amount] via M-Pesa Till (Ref: [Ref]). Household balance remaining: KSh [Balance]. Thank you! - Alpha Transporters',
  })

  const handleSendTest = async (e) => {
    e.preventDefault()
    setSending(true)

    setTimeout(() => {
      setSending(false)
      toast.success(`Mock test SMS dispatched successfully to ${testPhone}!`)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex">
      <Navigation />

      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-slate-900">SMS Centre & Reminders</h1>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              isAutomationActive ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}>
              {isAutomationActive ? 'Automation Active (Mock Mode)' : 'Automation Paused'}
            </span>
          </div>
          <button
            onClick={() => {
              setIsAutomationActive(!isAutomationActive)
              toast.info(isAutomationActive ? 'SMS automation paused.' : 'SMS automation resumed.')
            }}
            className={`text-xs font-medium px-3 py-1.5 rounded-xl flex items-center gap-1.5 border shadow-sm ${
              isAutomationActive ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            {isAutomationActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isAutomationActive ? 'Pause Automation' : 'Resume Automation'}
          </button>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Tabs */}
          <div className="flex gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-fit">
            <button
              onClick={() => setActiveTab('templates')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'templates' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Message Templates
            </button>
            <button
              onClick={() => setActiveTab('test')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'test' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Send Test SMS
            </button>
            <button
              onClick={() => setActiveTab('outbox')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'outbox' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Outbox & Delivery Logs
            </button>
          </div>

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-bold text-base text-slate-900">Customise Message Templates (Kenyan English)</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Term Fee Notice Template</label>
                  <textarea
                    rows={3}
                    value={templates.termNotice}
                    onChange={(e) => setTemplates({ ...templates, termNotice: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Due Date Reminder Template</label>
                  <textarea
                    rows={3}
                    value={templates.reminder}
                    onChange={(e) => setTemplates({ ...templates, reminder: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Payment Receipt Template</label>
                  <textarea
                    rows={3}
                    value={templates.receipt}
                    onChange={(e) => setTemplates({ ...templates, receipt: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 font-mono"
                  />
                </div>
                <button
                  onClick={() => toast.success('SMS templates saved successfully!')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-sm"
                >
                  Save Templates
                </button>
              </div>
            </div>
          )}

          {/* Test SMS Tab */}
          {activeTab === 'test' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 max-w-xl">
              <h3 className="font-bold text-base text-slate-900">Send Test SMS (Mock Sandbox Mode)</h3>
              <form onSubmit={handleSendTest} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Target Phone Number</label>
                  <input
                    type="text"
                    required
                    value={testPhone}
                    onChange={(e) => setTestPhone(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message Preview</label>
                  <textarea
                    rows={4}
                    value={testMessage}
                    onChange={(e) => setTestMessage(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-xl text-sm font-mono"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl shadow-sm flex items-center justify-center gap-2"
                >
                  {sending ? 'Dispatching...' : 'Send Test SMS'} <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* Outbox & History Tab */}
          {activeTab === 'outbox' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900">Outbox Delivery History</h3>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs uppercase">
                    <th className="py-3 px-4 font-medium">Recipient</th>
                    <th className="py-3 px-4 font-medium">Message Type</th>
                    <th className="py-3 px-4 font-medium">Message Body</th>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium">Timestamp (EAT)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 px-4 font-medium">+254 712 345678 (Mary Akinyi)</td>
                    <td className="py-3 px-4">Payment Receipt</td>
                    <td className="py-3 px-4 text-xs text-slate-600 truncate max-w-xs">Received KSh 15,000 via M-Pesa Till (Ref: RC999888)...</td>
                    <td className="py-3 px-4">
                      <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                        Delivered
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">Today, 09:16 AM</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
