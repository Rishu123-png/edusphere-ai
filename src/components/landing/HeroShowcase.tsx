import { useEffect, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { Check, MessageCircle, ScanFace, Sparkles } from 'lucide-react'

/**
 * HeroShowcase — a continuously playing "live school morning" simulation.
 *
 * Instead of a static screenshot, the hero visual behaves like a looping
 * product video: a face-scan sweeps, attendance gets verified, the counter
 * climbs, parent WhatsApp goes out, analytics bars rise — then it resets
 * and plays again. The whole card floats in 3D perspective space and tilts
 * toward the cursor, with floating notification cards parked at different
 * Z depths for a real 4D layered feel.
 */

const PHASE_DURATIONS = [2300, 2100, 2100, 2600] // scan → verified → notify → analytics
const STATUS_TEXT = ['Scanning face…', 'Face verified • 0.38s', 'Present marked • Class 6-A', 'Parent notified on WhatsApp']

const BARS = [
  { d: 'Mon', v: 62 },
  { d: 'Tue', v: 78 },
  { d: 'Wed', v: 71 },
  { d: 'Thu', v: 88 },
  { d: 'Fri', v: 83 },
  { d: 'Sat', v: 94 },
  { d: 'Today', v: 96 },
]

const ROWS = [
  { name: 'Aarav Sharma', meta: 'Class 6-A • Face scan', init: 'AS', hue: 'from-indigo-500 to-cyan-500' },
  { name: 'Priya Patel', meta: 'Class 7-B • QR scan', init: 'PP', hue: 'from-fuchsia-500 to-pink-500' },
  { name: 'Kabir Singh', meta: 'Class 6-A • Manual', init: 'KS', hue: 'from-amber-500 to-orange-500' },
]

export default function HeroShowcase() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState(0)

  // Pointer parallax tilt (spring-smoothed, desktop only)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 16, mass: 0.6 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16, mass: 0.6 })

  // Looping phase machine — the "video" timeline
  useEffect(() => {
    const id = setTimeout(() => setPhase(p => (p + 1) % PHASE_DURATIONS.length), PHASE_DURATIONS[phase])
    return () => clearTimeout(id)
  }, [phase])

  // Animated counters: climb after verification, reset when the loop restarts
  const present = useMotionValue(0)
  const presentText = useTransform(present, v => Math.round(v).toLocaleString('en-IN'))
  const pct = useMotionValue(0)
  const pctText = useTransform(pct, v => `${v.toFixed(1)}%`)
  useEffect(() => {
    const a = animate(present, phase === 0 ? 0 : 312, { duration: phase === 0 ? 0.5 : 1.8, ease: 'easeOut' })
    const b = animate(pct, phase === 0 ? 0 : 96.4, { duration: phase === 0 ? 0.5 : 2.2, ease: 'easeOut' })
    return () => {
      a.stop()
      b.stop()
    }
  }, [phase, present, pct])

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    if (!r.width || !r.height) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const barHeight = (v: number) => (phase >= 3 ? v : phase >= 1 ? Math.round(v * 0.6) : 26)

  return (
    <div className="relative" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      {/* Ambient glow behind the stage */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-indigo-500/35 via-cyan-400/20 to-fuchsia-500/30 opacity-60 blur-3xl"
      />

      <motion.div
        className="relative"
        style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
      >
        {/* ---------- MAIN CARD ---------- */}
        <div style={{ transform: 'translateZ(45px)' }}>
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0b1020]/85 shadow-[0_40px_120px_-20px_rgba(79,70,229,0.55)] backdrop-blur-2xl">
            <div aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />

            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 text-[12px] font-semibold text-white/70">EduSphere AI — Live Campus</span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> LIVE
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-[0.92fr_1.08fr] sm:gap-4 sm:p-5">
              {/* ----- LEFT: face scan stage ----- */}
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/45">
                  <ScanFace size={13} className="text-cyan-300" /> Morning attendance
                </div>

                <div className="relative h-36 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent sm:h-40">
                  {/* corner brackets */}
                  <span aria-hidden="true" className="absolute left-2.5 top-2.5 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-cyan-300/80" />
                  <span aria-hidden="true" className="absolute right-2.5 top-2.5 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-cyan-300/80" />
                  <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-cyan-300/80" />
                  <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-cyan-300/80" />

                  {/* expanding recognition ring */}
                  <motion.span
                    aria-hidden="true"
                    className="absolute left-1/2 top-[44%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/50"
                    style={{ x: '-50%', y: '-50%' }}
                    animate={phase === 0 && !reduce ? { scale: [1, 1.3], opacity: [0.6, 0] } : { opacity: 0 }}
                    transition={phase === 0 ? { duration: 1.6, repeat: Infinity, ease: 'easeOut' } : { duration: 0.25 }}
                  />

                  {/* avatar */}
                  <motion.div
                    className="absolute left-1/2 top-[44%]"
                    style={{ x: '-50%', y: '-50%' }}
                    animate={{ scale: phase >= 1 ? 0.9 : 1, opacity: phase >= 1 ? 0.5 : 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  >
                    <div className="grid h-[74px] w-[74px] place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-[22px] font-black text-white shadow-[0_0_36px_rgba(34,211,238,0.4)] ring-2 ring-white/25">
                      AS
                    </div>
                  </motion.div>

                  {/* scanning beam */}
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-4 h-9 bg-gradient-to-b from-transparent via-cyan-300/55 to-transparent blur-[1px]"
                    animate={phase === 0 && !reduce ? { top: ['10%', '76%', '10%'], opacity: 1 } : { opacity: 0 }}
                    transition={
                      phase === 0
                        ? { duration: 1.7, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }
                        : { duration: 0.25 }
                    }
                  />

                  {/* verified burst */}
                  <AnimatePresence>
                    {phase >= 1 && (
                      <motion.div
                        key="verified"
                        className="absolute inset-0 grid place-items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <motion.div
                          initial={{ scale: 0.3, rotate: -30 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0.4, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                          className="grid h-16 w-16 place-items-center rounded-full bg-emerald-400 shadow-[0_0_44px_rgba(52,211,153,0.65)]"
                        >
                          <Check size={30} strokeWidth={3.5} className="text-emerald-950" />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* status pill */}
                  <div className="absolute inset-x-0 bottom-2.5 flex justify-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={phase}
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold backdrop-blur ${
                          phase === 0
                            ? 'bg-cyan-400/15 text-cyan-200'
                            : 'bg-emerald-400/15 text-emerald-300'
                        }`}
                      >
                        {STATUS_TEXT[phase]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                {/* scanned student identity */}
                <motion.div
                  className="mt-3 flex items-center gap-2.5"
                  animate={{ opacity: phase >= 1 ? 1 : 0.35, y: phase >= 1 ? 0 : 6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-[11px] font-black text-white">
                    AS
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate text-[13px] font-bold text-white">Aarav Sharma</span>
                    <span className="block text-[11px] text-white/45">Class 6-A • Roll 12</span>
                  </span>
                  <span
                    className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      phase >= 1 ? 'bg-emerald-400/15 text-emerald-300' : 'bg-amber-400/15 text-amber-300'
                    }`}
                  >
                    {phase >= 1 ? 'Present' : 'Scanning'}
                  </span>
                </motion.div>
              </div>

              {/* ----- RIGHT: counters, chart, feed ----- */}
              <div className="flex flex-col">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/45">Present today</div>
                    <div className="mt-1 flex items-baseline gap-1.5 leading-none">
                      <span className="text-[32px] font-black tracking-tight text-white">
                        <motion.span>{presentText}</motion.span>
                      </span>
                      <span className="text-[12px] font-semibold text-white/40">/ 324</span>
                    </div>
                  </div>
                  <span className="rounded-full bg-cyan-400/10 px-2.5 py-1 text-[11px] font-bold text-cyan-300">
                    <motion.span>{pctText}</motion.span>
                  </span>
                </div>

                {/* weekly bars */}
                <div className="mt-4 flex h-[84px] items-end gap-1.5" aria-hidden="true">
                  {BARS.map((b, i) => (
                    <div key={b.d} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <motion.div
                        className="w-full rounded-t-md"
                        style={{
                          background:
                            i === BARS.length - 1
                              ? 'linear-gradient(180deg,#22D3EE,#A855F7)'
                              : 'linear-gradient(180deg, rgba(129,140,248,0.8), rgba(79,70,229,0.3))',
                          boxShadow: i === BARS.length - 1 ? '0 0 18px rgba(34,211,238,0.45)' : undefined,
                        }}
                        animate={{ height: `${barHeight(b.v)}%` }}
                        transition={{ type: 'spring', stiffness: 110, damping: 20, delay: i * 0.06 }}
                      />
                      <span className="text-[9px] font-semibold text-white/35">{b.d}</span>
                    </div>
                  ))}
                </div>

                <div className="my-3.5 h-px bg-white/[0.07]" />

                {/* live feed rows */}
                <div className="space-y-2">
                  {ROWS.map((r, i) => {
                    const active = i < phase
                    return (
                      <motion.div
                        key={r.name}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-2.5 py-2"
                        animate={{ opacity: active ? 1 : 0.25, x: active ? 0 : 14, scale: active ? 1 : 0.98 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 24, delay: i * 0.04 }}
                      >
                        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br ${r.hue} text-[9px] font-black text-white`}>
                          {r.init}
                        </span>
                        <span className="min-w-0 leading-tight">
                          <span className="block truncate text-[11.5px] font-bold text-white">{r.name}</span>
                          <span className="block truncate text-[10px] text-white/40">{r.meta}</span>
                        </span>
                        <span
                          className={`ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold ${
                            active ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/[0.06] text-white/35'
                          }`}
                        >
                          {active && <Check size={10} strokeWidth={3} />}
                          {active ? 'Present' : 'Waiting'}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- FLOATING CARD A: verified badge ---------- */}
        <div className="absolute -right-2 -top-7 z-20 sm:-right-7" style={{ transform: 'translateZ(105px)' }}>
          <span className="animate-float-y block" style={{ animationDelay: '0s' }}>
            <motion.div
              initial={false}
              animate={phase >= 1 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex items-center gap-2.5 rounded-2xl border border-emerald-300/25 bg-[#0c1228]/90 py-2.5 pl-3 pr-4 shadow-[0_18px_40px_-8px_rgba(16,185,129,0.35)] backdrop-blur-xl"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-400 text-emerald-950">
                <Check size={16} strokeWidth={3} />
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] font-extrabold text-white">Face verified</span>
                <span className="block text-[10px] text-white/50">in 0.38 seconds</span>
              </span>
            </motion.div>
          </span>
        </div>

        {/* ---------- FLOATING CARD B: WhatsApp toast ---------- */}
        <div className="absolute -bottom-8 -left-2 z-20 sm:-left-9" style={{ transform: 'translateZ(85px)' }}>
          <span className="animate-float-y block" style={{ animationDelay: '1.3s' }}>
            <motion.div
              initial={false}
              animate={phase >= 2 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="flex max-w-[210px] items-center gap-2.5 rounded-2xl border border-white/[0.12] bg-[#0c1228]/90 py-2.5 pl-3 pr-4 shadow-[0_18px_40px_-8px_rgba(34,211,238,0.3)] backdrop-blur-xl"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                <MessageCircle size={15} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[12px] font-extrabold text-white">WhatsApp sent</span>
                <span className="block truncate text-[10px] text-white/50">"Aarav is present today"</span>
              </span>
            </motion.div>
          </span>
        </div>

        {/* ---------- FLOATING CARD C: AI insight ---------- */}
        <div className="absolute -left-7 top-1/3 z-20 hidden lg:block" style={{ transform: 'translateZ(65px)' }}>
          <span className="animate-float-y block" style={{ animationDelay: '0.7s' }}>
            <motion.div
              initial={false}
              animate={phase >= 3 ? { opacity: 1, scale: 1 } : { opacity: 0.55, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="flex items-center gap-2.5 rounded-2xl border border-violet-300/25 bg-[#0c1228]/90 py-2.5 pl-3 pr-4 shadow-[0_18px_40px_-8px_rgba(168,85,247,0.35)] backdrop-blur-xl"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                <Sparkles size={15} />
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] font-extrabold text-white">AI Insight</span>
                <span className="block text-[10px] text-white/50">3 students need attention</span>
              </span>
            </motion.div>
          </span>
        </div>
      </motion.div>
    </div>
  )
}
