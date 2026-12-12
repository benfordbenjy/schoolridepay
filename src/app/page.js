import Link from 'next/link'
import { Bus, ArrowRight, ShieldCheck, Smartphone, Users } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fcfbf9] text-slate-900 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-sm">
              <Bus className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">SchoolRide Pay</span>
              <span className="block text-xs text-slate-500">Transport Operator Billing (Kenya)</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-4 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-sm transition-colors"
            >
              Register Operator
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold mb-6">
          <span>🇰🇪 Built Exclusively for Kenyan School-Transport Operators</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl text-slate-900 mb-6">
          Term-Based Fee Collection & <span className="text-emerald-600">Sibling Payment Reconciliation</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10">
          Manage 21–50 children effortlessly. Track term invoices, record M-Pesa Buy Goods Till payments, split household payments across siblings, and notify parents via SMS.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
          <Link
            href="/dashboard"
            className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
          >
            Open Operator Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/onboarding"
            className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium px-6 py-3.5 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            Setup Till Workspace
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 text-left w-full">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl w-fit mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-slate-900 mb-2">Multi-Child Sibling Splits</h3>
            <p className="text-sm text-slate-600">
              One parent often pays for 2 or 3 children at once. Easily split a single KSh 15,000 M-Pesa transaction across multiple child term invoices.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl w-fit mb-4">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-slate-900 mb-2">SMS-Only Parent Communication</h3>
            <p className="text-sm text-slate-600">
              Parents never login or download apps. Dispatch instant payment receipts, term opening notices, and balance reminders via automated SMS.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="bg-amber-50 text-amber-600 p-3 rounded-xl w-fit mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-slate-900 mb-2">Operator-Only Secure Access</h3>
            <p className="text-sm text-slate-600">
              Secured with Supabase Row Level Security (RLS) ensuring strict workspace tenant isolation. No M-Pesa PINs or operator passwords are ever stored.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <p>© 2027 SchoolRide Pay. Term-based transport fee reconciliation for Kenya.</p>
      </footer>
    </div>
  )
}
