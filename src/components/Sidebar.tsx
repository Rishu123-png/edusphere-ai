import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  LayoutDashboard, Users, GraduationCap, ClipboardCheck, FileText, Brain,
  CalendarClock, Bell, MessageCircle, Settings, Shield, BarChart3, CalendarDays,
  ChevronRight, Sparkles, type LucideIcon,
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  roles: string[]
  group: string
  grad: string
}

const GROUPS = [
  { id: 'overview', label: 'Overview' },
  { id: 'people', label: 'People' },
  { id: 'daily', label: 'Daily operations' },
  { id: 'intelligence', label: 'Intelligence' },
  { id: 'system', label: 'System' },
]

const nav: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['super_admin', 'school_admin', 'teacher'], group: 'overview', grad: 'from-indigo-500 to-violet-600' },
  { to: '/students', label: 'Students', icon: Users, roles: ['super_admin', 'school_admin', 'teacher'], group: 'people', grad: 'from-cyan-500 to-blue-600' },
  { to: '/teachers', label: 'Teachers', icon: GraduationCap, roles: ['super_admin', 'school_admin'], group: 'people', grad: 'from-emerald-500 to-teal-600' },
  { to: '/attendance', label: 'Attendance', icon: ClipboardCheck, roles: ['super_admin', 'school_admin', 'teacher'], group: 'daily', grad: 'from-teal-400 to-emerald-600' },
  { to: '/marks', label: 'Marks', icon: FileText, roles: ['super_admin', 'school_admin', 'teacher'], group: 'daily', grad: 'from-fuchsia-500 to-pink-600' },
  { to: '/schedule', label: 'Schedule', icon: CalendarClock, roles: ['super_admin', 'school_admin', 'teacher'], group: 'daily', grad: 'from-amber-500 to-orange-600' },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays, roles: ['super_admin', 'school_admin', 'teacher'], group: 'daily', grad: 'from-rose-500 to-pink-600' },
  { to: '/ai', label: 'AI Insights', icon: Brain, roles: ['super_admin', 'school_admin', 'teacher'], group: 'intelligence', grad: 'from-violet-500 to-fuchsia-600' },
  { to: '/reports', label: 'Reports', icon: BarChart3, roles: ['super_admin', 'school_admin', 'teacher'], group: 'intelligence', grad: 'from-sky-500 to-cyan-600' },
  { to: '/notifications', label: 'Notifications', icon: Bell, roles: ['super_admin', 'school_admin', 'teacher'], group: 'intelligence', grad: 'from-yellow-500 to-amber-600' },
  { to: '/whatsapp', label: 'WhatsApp', icon: MessageCircle, roles: ['super_admin', 'school_admin', 'teacher'], group: 'intelligence', grad: 'from-green-500 to-emerald-600' },
  { to: '/superadmin', label: 'Super Admin', icon: Shield, roles: ['super_admin'], group: 'system', grad: 'from-red-500 to-rose-600' },
  { to: '/settings', label: 'Settings', icon: Settings, roles: ['super_admin', 'school_admin', 'teacher'], group: 'system', grad: 'from-slate-500 to-indigo-600' },
]

export default function Sidebar() {
  const { profile } = useAuth()
  const role = profile?.role || 'teacher'
  const visible = nav.filter(n => n.roles.includes(role))
  const groups = GROUPS
    .map(g => ({ ...g, items: visible.filter(i => i.group === g.id) }))
    .filter(g => g.items.length > 0)
  const initial = (profile?.displayName || profile?.email || 'E').charAt(0).toUpperCase()

  // Spotlight hover: track cursor position inside each nav item (CSS vars)
  const spotlight = (e: ReactPointerEvent<HTMLElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <aside className="relative hidden h-screen w-[280px] shrink-0 flex-col overflow-hidden border-r border-slate-200/80 bg-white/80 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#070b1d]/90 md:flex">
      {/* ambient 4D glows + top sheen */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-400/20" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />

      {/* Logo */}
      <div className="relative p-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="animate-float-y grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-600/35 ring-1 ring-white/25">
            <Sparkles size={18} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-[16px] font-extrabold leading-none tracking-tight text-slate-900 dark:text-white">
              Edu<span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Sphere</span> AI
            </div>
            <div className="mt-1.5 truncate text-[10.5px] font-medium capitalize text-slate-500 dark:text-white/45">
              {role.replace('_', ' ')} • {profile?.schoolCode || 'GLOBAL'}
            </div>
          </div>
        </div>
        <div className="mt-4 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent dark:via-white/10" />
      </div>

      {/* Nav */}
      <nav className="scrollbar-thin relative flex-1 overflow-y-auto px-3 pb-3">
        {groups.map((group, gi) => (
          <div key={group.id} className={gi === 0 ? '' : 'pt-3'}>
            <div className="px-3 pb-1.5 pt-2 text-[9.5px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-white/35">
              {group.label}
            </div>
            <div className="space-y-1">
              {group.items.map((item, ii) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (gi * 3 + ii) * 0.045, type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <NavLink
                    to={item.to}
                    onPointerMove={spotlight}
                    className="group side-link relative flex items-center gap-3 rounded-2xl px-3 py-2.5 outline-none transition-transform duration-200 hover:translate-x-0.5 focus-visible:ring-2 focus-visible:ring-indigo-500/60"
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="sidebar-active-pill"
                            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 shadow-lg shadow-indigo-600/35"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{ background: 'radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.18), transparent 70%)' }}
                        />
                        <span
                          className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1 transition-all duration-300 group-hover:scale-105 ${
                            isActive
                              ? `bg-gradient-to-br ${item.grad} text-white ring-white/25 shadow-lg`
                              : 'bg-slate-100 text-slate-500 ring-slate-200 dark:bg-white/[0.06] dark:text-white/60 dark:ring-white/10'
                          }`}
                        >
                          <item.icon size={17} />
                        </span>
                        <span
                          className={`relative z-10 flex-1 text-[13.5px] font-semibold tracking-tight transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'text-slate-600 group-hover:text-slate-900 dark:text-white/60 dark:group-hover:text-white'
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive && <ChevronRight size={15} className="relative z-10 shrink-0 text-white/90" />}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer: profile + engine status */}
      <div className="relative border-t border-slate-200/80 p-4 dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-[1.5px] shadow-lg shadow-indigo-600/25">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0b1026] text-[13px] font-extrabold text-white">
              {initial}
            </span>
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-[13px] font-bold text-slate-900 dark:text-white">
              {profile?.displayName || profile?.email || 'Teacher'}
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[10.5px] capitalize text-slate-500 dark:text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
              {role.replace('_', ' ')} • Online
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 via-violet-500/[0.06] to-cyan-500/10 px-3 py-2 text-[10px] font-semibold text-slate-500 dark:text-white/50">
          <Sparkles size={12} className="text-indigo-500 dark:text-cyan-300" />
          v3.0 PWA • Gemini + Groq AI • Firebase
        </div>
      </div>
    </aside>
  )
}
