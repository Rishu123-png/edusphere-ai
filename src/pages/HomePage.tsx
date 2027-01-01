import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  GraduationCap,
  MessageCircle,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
  Zap,
  Github,
} from 'lucide-react'
import Aurora from '@/components/react-bits/Aurora'
import BlurText from '@/components/react-bits/BlurText'
import ClickSpark from '@/components/react-bits/ClickSpark'
import CountUp from '@/components/react-bits/CountUp'
import DotGrid from '@/components/react-bits/DotGrid'
import GlassIcons, { type GlassIconsItem } from '@/components/react-bits/GlassIcons'
import GradientText from '@/components/react-bits/GradientText'
import RotatingWord from '@/components/landing/RotatingWord'
import ShinyText from '@/components/react-bits/ShinyText'
import SpotlightCard from '@/components/react-bits/SpotlightCard'
import StarBorder from '@/components/react-bits/StarBorder'
import LandingNav from '@/components/landing/LandingNav'
import HeroShowcase from '@/components/landing/HeroShowcase'
import Tilt from '@/components/landing/Tilt'
import ScrollReveal from '@/components/ScrollReveal'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ThreeHero = lazy(() => import('@/components/ThreeHero'))
import heroLoopVideo from '@/assets/hero-videos/hero-loop.mp4'
import heroPoster from '@/assets/hero-options/option-a-school-photo.jpg'
import { useReducedMotion } from 'motion/react'
import { useAuth } from '@/contexts/AuthContext'

const tickerItems = ['Face Recognition Attendance', 'AI Copilot for Teachers', 'Digital Marks & Report Cards', 'WhatsApp Parent Alerts', 'Offline-First PWA', 'Smart Reports & Analytics']


const features = [
  {
    icon: ScanFace,
    title: 'Face Recognition Attendance',
    desc: 'Mark an entire classroom in seconds with on-device face matching. No proxies, no paper registers, no manual roll call.',
    color: '#22D3EE',
    tag: '0.4s per scan',
  },
  {
    icon: Brain,
    title: 'AI Assistant for Teachers',
    desc: 'Ask about attendance trends, at-risk students or question papers. Get instant, context-aware answers powered by Gemini & Groq.',
    color: '#A855F7',
    tag: '24/7 copilot',
  },
  {
    icon: FileText,
    title: 'Marks & Report Cards',
    desc: 'Enter marks once and generate polished PDF report cards, merit lists, ID cards and transfer certificates in a single tap.',
    color: '#6366F1',
    tag: 'One-tap PDFs',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Parent Updates',
    desc: 'Send attendance alerts, results and notices straight to parents on WhatsApp — the channel they actually check.',
    color: '#22C55E',
    tag: 'Instant delivery',
  },
  {
    icon: WifiOff,
    title: 'Offline-first PWA',
    desc: 'Keep working when the school Wi-Fi drops. Attendance and marks queue locally and auto-sync the moment you reconnect.',
    color: '#F59E0B',
    tag: 'Always available',
  },
  {
    icon: BarChart3,
    title: 'Live Insights & Reports',
    desc: 'Beautiful dashboards for attendance, performance and school operations — exportable to Excel and PDF anytime.',
    color: '#EC4899',
    tag: 'Real-time',
  },
]

const steps = [
  {
    number: '01',
    icon: GraduationCap,
    title: 'Set up your school',
    desc: 'Create your workspace, add classes, subjects and teachers. Invite your team with a simple school code.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Add students & faces',
    desc: 'Bulk-import student records with Excel or add them one by one, then capture face samples for instant recognition.',
  },
  {
    number: '03',
    icon: Zap,
    title: 'Teach, track & share',
    desc: 'Take attendance, record marks, ask the AI assistant and keep parents in the loop — all from one mobile-first app.',
  },
]

export default function HomePage() {
  const { user } = useAuth()
  const reduceMotion = useReducedMotion()
  const entry = user ? '/dashboard' : '/login'

  // Compact sizing for the module icon row on small screens
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches,
  )
  const [coarsePointer] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const onChange = () => setCompact(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Hero background parallax (GSAP scrub, desktop + mobile, reduced-motion safe)
  const heroBgRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = heroBgRef.current
    if (reduceMotion || !el?.parentElement) return
    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: 70,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement as HTMLElement, start: 'top top', end: 'bottom top', scrub: true },
      })
    })
    return () => ctx.revert()
  }, [reduceMotion])

  const moduleIcons: GlassIconsItem[] = [
    { icon: <ScanFace size={26} />, label: 'Attendance', color: '#22D3EE', href: entry },
    { icon: <Users size={26} />, label: 'Students', color: '#6366F1', href: entry },
    { icon: <FileText size={26} />, label: 'Marks & PDFs', color: '#A855F7', href: entry },
    { icon: <Brain size={26} />, label: 'AI Insights', color: '#EC4899', href: entry },
    { icon: <MessageCircle size={26} />, label: 'WhatsApp', color: '#22C55E', href: entry },
    { icon: <CalendarDays size={26} />, label: 'Timetable', color: '#F59E0B', href: entry },
    { icon: <ShieldCheck size={26} />, label: 'Role Security', color: '#38BDF8', href: entry },
  ]

  return (
    <ClickSpark
      sparkColor={['#22D3EE', '#A855F7', '#818CF8']}
      sparkSize={9}
      sparkRadius={24}
      sparkCount={8}
      duration={460}
      easing="ease-out"
    >
      <div className="landing-root relative min-h-[100dvh] overflow-x-hidden bg-[#050816] text-white">
        <LandingNav />

        {/* ================= HERO ================= */}
        <section className="relative isolate overflow-hidden pb-24 pt-[112px] sm:pt-[140px] lg:pb-32">
          <div ref={heroBgRef} className="pointer-events-none absolute inset-0 -z-10 scale-[1.15]">
            {reduceMotion ? (
              <img src={heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-75" />
            ) : (
              <video
                className="absolute inset-0 h-full w-full object-cover opacity-75"
                src={heroLoopVideo}
                poster={heroPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            )}
            {!coarsePointer && (<Aurora
              colorStops={['#1E1B4B', '#4F46E5', '#7C3AED', '#22D3EE']}
              amplitude={0.95}
              blend={0.55}
              speed={0.65}
              height={0.72}
              glow={0.7}
              brightness={0.95}
              layers={2}
              direction="top"
              opacity={0.35}
            />)}
            <Suspense fallback={null}>
              <ThreeHero className="absolute inset-0 opacity-75 mix-blend-screen" />
            </Suspense>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(5,8,22,0.92) 0%, rgba(5,8,22,0.62) 42%, rgba(5,8,22,0.28) 72%, rgba(5,8,22,0.5) 100%),' +
                  'linear-gradient(180deg, rgba(5,8,22,0.6) 0%, transparent 24%),' +
                  'radial-gradient(ellipse 60% 45% at 18% 12%, rgba(79,70,229,0.32), transparent 65%),' +
                  'radial-gradient(ellipse 55% 40% at 82% 22%, rgba(34,211,238,0.16), transparent 65%),' +
                  'radial-gradient(ellipse 70% 60% at 50% 0%, transparent 0%, rgba(5,8,22,0.55) 75%),' +
                  'linear-gradient(180deg, transparent 55%, #050816 100%)',
              }}
            />
          </div>

          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
              <div className="relative z-10">
                <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-center backdrop-blur-md">
                  <Sparkles size={13} className="shrink-0 text-cyan-300" />
                  <ShinyText
                    text="AI-powered School OS · Built for modern campuses"
                    color="rgba(255,255,255,0.78)"
                    shineColor="#67E8F9"
                    speed={3.2}
                    className="!text-[11px] !font-bold !tracking-[0.06em] min-w-0"
                  />
                </div>

                <h1 className="mt-7 flex flex-wrap items-baseline gap-x-[0.24em] text-[34px] font-black leading-[1.08] tracking-[-0.035em] sm:text-[54px] lg:text-[62px]">
                  <BlurText
                    text="Run your school with"
                    delay={60}
                    animateBy="words"
                    direction="bottom"
                    trigger="load"
                    className="justify-start"
                  />
                  <RotatingWord
                    texts={['intelligence.', 'automation.', 'clarity.', 'confidence.']}
                    interval={2600}
                  />
                </h1>

                <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
                  Face-recognition attendance, an AI copilot for teachers, digital marks & report cards, and instant WhatsApp
                  parent updates — all inside one fast, offline-ready app.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <StarBorder
                    as={Link}
                    to={entry}
                    color="#22D3EE"
                    trailColor="#A855F7"
                    duration={6}
                    className="!px-7 !py-4 !text-[14px] !font-bold !text-white"
                    style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #9333EA 100%)', borderRadius: 999 }}
                  >
                    <span className="flex items-center gap-2">
                      {user ? 'Open Dashboard' : 'Get Started Free'}
                      <ArrowRight size={17} />
                    </span>
                  </StarBorder>
                  <a
                    href="#features"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-[14px] font-semibold text-white/85 backdrop-blur transition hover:border-white/30 hover:bg-white/[0.08]"
                  >
                    Explore Features
                    <ArrowRight size={15} className="rotate-90" />
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-white/45">
                  {['No credit card needed', 'Mobile-first PWA', 'Verified & secure'].map(item => (
                    <span key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 lg:pl-4">
                <HeroShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* ================= IMPACT STRIP ================= */}
        {/* ================= LIVE TICKER ================= */}
        <div className="group relative overflow-hidden border-b border-white/[0.06] bg-white/[0.015] py-4" aria-hidden="true">
          <div className="animate-marquee flex w-max items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.16em] text-white/40">
                <Sparkles size={14} className="text-cyan-300/80" /> {item}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050816] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050816] to-transparent" />
        </div>

        <section id="impact" className="relative border-y border-white/[0.08] bg-white/[0.02] py-10">
          <ScrollReveal>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 sm:px-8 lg:grid-cols-4">
            {[
              { to: 0.4, decimals: 1, suffix: 's', label: 'Average face match', sub: 'Instant roll call' },
              { to: 100, decimals: 0, suffix: '%', label: 'Offline capable', sub: 'Auto-sync on reconnect' },
              { to: 1, decimals: 0, suffix: '-tap', label: 'PDF report cards', sub: 'Also merit lists & IDs' },
              { to: 24, decimals: 0, suffix: '/7', label: 'AI school assistant', sub: 'Gemini + Groq powered' },
            ].map(metric => (
              <div key={metric.label} className="px-3 text-center lg:border-r lg:last:border-r-0 lg:border-white/[0.08]">
                <div className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-[32px] font-black tracking-tight text-transparent sm:text-[40px]">
                  <CountUp to={metric.to} decimals={metric.decimals} suffix={metric.suffix} duration={1.8} trigger="view" />
                </div>
                <div className="mt-1 text-[12px] font-bold text-white/85 sm:text-[13px]">{metric.label}</div>
                <div className="mt-0.5 text-[10px] text-white/40">{metric.sub}</div>
              </div>
            ))}
          </div>
          </ScrollReveal>
        </section>

        {/* ================= FEATURES ================= */}
        <section id="features" className="relative isolate overflow-hidden py-24 sm:py-28">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-45">
            <DotGrid
              dotSize={2.5}
              gap={28}
              baseColor="#4F46E5"
              activeColor="#22D3EE"
              proximity={140}
              fade={0.85}
              opacity={0.6}
            />
          </div>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-300">
                Everything in one place
              </span>
              <h2 className="mt-5 text-[32px] font-black leading-[1.12] tracking-[-0.035em] sm:text-[46px]">
                <BlurText text="Built for the way" delay={50} trigger="view" className="justify-center" />
                <span className="block">
                  <GradientText
                    colors={['#818CF8', '#22D3EE', '#C084FC', '#818CF8']}
                    animationSpeed={7}
                    className="font-black"
                  >
                    real schools actually work.
                  </GradientText>
                </span>
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
                Replace five disconnected tools with one intelligent workspace designed for Indian classrooms, teachers and
                principals.
              </p>
            </div>

            </ScrollReveal>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <ScrollReveal key={feature.title} className="h-full" delay={i * 0.08}>
                <Tilt maxTilt={7} scale={1.02} className="h-full">
                <SpotlightCard
                  spotlightColor={feature.color}
                  intensity={0.35}
                  spotlightSize={280}
                  theme="dark"
                  className="h-full !rounded-[24px] !bg-[#0c1228]/90 !p-7"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10"
                      style={{
                        background: `linear-gradient(135deg, ${feature.color}26, ${feature.color}0d)`,
                        color: feature.color,
                      }}
                    >
                      <feature.icon size={23} />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-white/55">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[17px] font-extrabold tracking-tight text-white">{feature.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-white/55">{feature.desc}</p>
                </SpotlightCard>
                </Tilt>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= MODULES ================= */}
        <section id="modules" className="relative overflow-hidden py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(124,58,237,0.14), transparent 70%)',
            }}
          />
          <ScrollReveal>
          <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300">
              <Clock3 size={12} /> One workspace, every module
            </span>
            <h2 className="mt-5 text-[30px] font-black tracking-[-0.035em] sm:text-[42px]">
              Tap into your entire school
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-white/55">
              From morning attendance to end-of-term report cards — every tool is a tap away, on desktop or mobile.
            </p>

            <div className="mt-10">
              <GlassIcons items={moduleIcons} size={compact ? 54 : 78} gap={compact ? 16 : 22} columns={7} theme="dark" labels="always" />
            </div>
          </div>
          </ScrollReveal>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section id="how-it-works" className="relative py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-fuchsia-300">
                Up and running in minutes
              </span>
              <h2 className="mt-5 text-[30px] font-black tracking-[-0.035em] sm:text-[44px]">How it works</h2>
            </div>

            </ScrollReveal>
            <div className="relative mt-14 grid gap-6 md:grid-cols-3">
              <div className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent md:block" />
              {steps.map((step, i) => (
                <div key={step.number} className="relative"><ScrollReveal className="h-full" delay={i * 0.1}><Tilt maxTilt={5} scale={1.02}>
                  <div className="flex items-center gap-4 md:flex-col md:items-start">
                    <span
                      className="relative z-10 grid h-[86px] w-[86px] shrink-0 place-items-center rounded-[26px] border border-white/15 shadow-[0_0_40px_rgba(79,70,229,0.2)]"
                      style={{
                        background: ['linear-gradient(135deg,#4F46E5,#7C3AED)', 'linear-gradient(135deg,#7C3AED,#A855F7)', 'linear-gradient(135deg,#0891B2,#4F46E5)'][i],
                      }}
                    >
                      <step.icon size={32} className="text-white" />
                    </span>
                    <span className="text-[11px] font-black tracking-[0.2em] text-cyan-300/80">STEP {step.number}</span>
                  </div>
                  <div className="mt-4 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur">
                    <h3 className="text-[17px] font-extrabold text-white">{step.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/55">{step.desc}</p>
                  </div>
                </Tilt></ScrollReveal></div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="relative isolate overflow-hidden py-20 sm:py-28">
          <div className="pointer-events-none absolute inset-0 -z-10">
            {!coarsePointer && (<Aurora
              colorStops={['#312E81', '#7C3AED', '#22D3EE']}
              amplitude={0.7}
              blend={0.5}
              speed={0.5}
              height={0.55}
              glow={0.6}
              layers={1}
              direction="bottom"
              opacity={0.65}
            />)}
          </div>
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <ScrollReveal>
            <Tilt maxTilt={4} scale={1.01} glare radius={32} className="mx-auto max-w-3xl"><div className="rounded-[32px] border border-white/12 bg-[#0b1026]/75 p-9 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-14">
              <span className="animate-float-y inline-flex h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 shadow-[0_0_30px_rgba(124,58,237,0.45)]">
                <Sparkles size={22} />
              </span>
              <h2 className="mt-6 text-[30px] font-black leading-tight tracking-[-0.035em] sm:text-[44px]">
                <BlurText text="Ready to make your school smarter?" delay={40} trigger="view" className="justify-center" />
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-white/55">
                Join the next generation of schools running on AI-assisted attendance, instant reports and happier
                parent communication.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <StarBorder
                  as={Link}
                  to={entry}
                  color="#22D3EE"
                  trailColor="#A855F7"
                  duration={5}
                  className="!px-8 !py-4 !text-[14px] !font-bold !text-white"
                  style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #9333EA 100%)', borderRadius: 999 }}
                >
                  <span className="flex items-center gap-2">
                    {user ? 'Open Dashboard' : 'Create Free Account'}
                    <ArrowRight size={17} />
                  </span>
                </StarBorder>
                <Link
                  to="/login"
                  className="rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-[14px] font-semibold text-white/80 transition hover:bg-white/[0.09]"
                >
                  Sign in
                </Link>
              </div>
            </div></Tilt>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-white/[0.08] bg-[#040611] py-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="animate-float-y grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">
                    <Sparkles size={17} />
                  </div>
                  <span className="text-[17px] font-extrabold tracking-tight text-white">
                    Edu<span className="text-indigo-400">Sphere</span> AI
                  </span>
                </div>
                <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-white/45">
                  An AI-powered, mobile-first school management platform built for teachers, students and principals.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-medium text-white/55">
                <a href="#features" className="inline-block transition duration-300 hover:-translate-y-0.5 hover:text-cyan-300">Features</a>
                <a href="#modules" className="inline-block transition duration-300 hover:-translate-y-0.5 hover:text-cyan-300">Modules</a>
                <a href="#how-it-works" className="inline-block transition duration-300 hover:-translate-y-0.5 hover:text-cyan-300">How it works</a>
                <Link to="/login" className="inline-block transition duration-300 hover:-translate-y-0.5 hover:text-cyan-300">Sign in</Link>
              </div>
            </div>
            <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-[11px] text-white/35 sm:flex-row">
              <span>© {new Date().getFullYear()} EduSphere AI. All rights reserved.</span>
              <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>Animations powered by React Bits • Firebase secured</span>
                <a
                  href="https://github.com/Rishu123-png"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub — Rishu Jaswar"
                  aria-label="Built by Rishu Jaswar — GitHub profile"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] cursor-pointer px-3.5 py-1.5 text-[11px] font-semibold text-white/75 transition-all hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
                >
                  <Github size={13} className="text-violet-300 transition-transform group-hover:scale-110" />
                  Built by Rishu Jaswar
                </a>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </ClickSpark>
  )
}
