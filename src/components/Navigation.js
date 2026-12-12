'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarDays, 
  Receipt, 
  Wallet, 
  Inbox, 
  MessageSquareText, 
  FileText,
  Settings, 
  LogOut,
  Bus
} from 'lucide-react'

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Parents & Households', href: '/parents', icon: Users },
  { name: 'Students', href: '/children', icon: GraduationCap },
  { name: 'School Terms', href: '/terms', icon: CalendarDays },
  { name: 'Invoices & Billing', href: '/invoices', icon: Receipt },
  { name: 'Payments Ledger', href: '/payments', icon: Wallet },
  { name: 'Till Reconciliation', href: '/reconciliation', icon: Inbox },
  { name: 'SMS Centre', href: '/sms', icon: MessageSquareText },
  { name: 'Reports & Statements', href: '/reports', icon: FileText },
  { name: 'Settings & Till', href: '/settings', icon: Settings },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-slate-900 text-slate-100 border-r border-slate-800">
        <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-800">
          <div className="bg-emerald-600 p-2 rounded-lg text-white">
            <Bus className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight">SchoolRide Pay</span>
            <span className="block text-xs text-slate-400">Operator Portal (Kenya)</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/60 p-3 rounded-lg mb-3 text-xs text-slate-400">
            <p className="font-medium text-slate-200">Till # 543210</p>
            <p className="truncate">Alpha Transporters</p>
          </div>
          <Link
            href="/login"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50 px-2 py-1 flex justify-around items-center">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center py-2 px-3 rounded-lg text-xs ${
                isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="truncate max-w-[64px]">{item.name.split(' ')[0]}</span>
            </Link>
          )
        })}
      </div>
    </>
  )
}
