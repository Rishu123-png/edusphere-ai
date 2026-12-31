import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'motion/react'

/**
 * RotatingWord — overlap-proof rotating headline word with a 4D feel.
 *
 * Why not the stock react-bits RotatingText? That component splits words into
 * per-character spans and animates flex `layout`, so during a change the
 * exiting and entering words both live in the flex flow at once — they
 * visibly stack/overlap and the line jumps around.
 *
 * This version guarantees a single masked slot instead:
 *  • A hidden grid sizer (largest text) reserves a constant width/height, so
 *    line breaks never jump when words change length.
 *  • AnimatePresence mode="wait" keeps exactly ONE word mounted at a time —
 *    words physically cannot overlap.
 *
 * The 4D layer on top:
 *  • 3D flip transitions — the word rotates in X/Y space with perspective,
 *    scales and blurs as it travels through the mask (like a cube face).
 *  • Extruded depth — three solid shadow copies sit behind the gradient
 *    face at negative Z offsets, giving the word a thick 3D block body.
 *  • Pointer parallax — moving the cursor over the word tilts the whole
 *    slot in 3D (spring-smoothed rotateX/rotateY with real perspective).
 *  • Ambience — a pulsing gradient glow behind the word plus tiny floating
 *    sparkle dots drifting around the slot.
 *  • Pauses on hover and respects prefers-reduced-motion (fade-only).
 */

const DEPTH_LAYERS = [
  { color: '#3730a3', opacity: 0.85, dx: -2.5, dy: 2.5, dz: -3 },
  { color: '#2e1065', opacity: 0.6, dx: -5, dy: 5, dz: -6 },
  { color: '#1e1b4b', opacity: 0.4, dx: -7.5, dy: 7.5, dz: -9 },
]

const SPARKLES = [
  { className: '-left-[0.34em] top-[0.02em] h-[0.085em] w-[0.085em] bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]', delay: '0s' },
  { className: '-right-[0.3em] top-[0.38em] h-[0.07em] w-[0.07em] bg-fuchsia-300 shadow-[0_0_10px_rgba(240,171,252,0.9)]', delay: '1.2s' },
  { className: '-bottom-[0.2em] left-[0.12em] h-[0.06em] w-[0.06em] bg-indigo-300 shadow-[0_0_8px_rgba(165,180,252,0.9)]', delay: '0.6s' },
]

export default function RotatingWord({
  texts,
  interval = 2600,
  className = '',
}: {
  texts: string[]
  interval?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Pointer parallax: normalized -0.5..0.5 offsets fed through springs so the
  // 3D tilt trails the cursor with physical lag instead of snapping.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 140, damping: 16, mass: 0.6 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [11, -11]), { stiffness: 140, damping: 16, mass: 0.6 })

  useEffect(() => {
    if (paused || texts.length < 2) return
    const id = setTimeout(() => setIndex(i => (i + 1) % texts.length), interval)
    return () => clearTimeout(id)
  }, [paused, interval, index, texts.length])

  const variants = useMemo(() => {
    const wrap: Variants = { enter: {}, center: {}, exit: {} }
    const word: Variants = reduce
      ? {
          enter: { opacity: 0 },
          center: { opacity: 1, transition: { duration: 0.35 } },
          exit: { opacity: 0, transition: { duration: 0.2 } },
        }
      : {
          enter: { y: '115%', rotateX: -82, rotateY: 16, scale: 0.9, opacity: 0, filter: 'blur(10px)' },
          center: {
            y: '0%',
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          },
          exit: {
            y: '-115%',
            rotateX: 82,
            rotateY: -16,
            scale: 0.94,
            opacity: 0,
            filter: 'blur(10px)',
            transition: { duration: 0.3, ease: [0.55, 0, 0.75, 0] },
          },
        }
    const underline: Variants = reduce
      ? {
          enter: { opacity: 0 },
          center: { opacity: 0.9, transition: { duration: 0.35 } },
          exit: { opacity: 0, transition: { duration: 0.15 } },
        }
      : {
          enter: { scaleX: 0, opacity: 1 },
          center: {
            scaleX: 1,
            opacity: 1,
            transition: { type: 'spring', stiffness: 240, damping: 26, delay: 0.08 },
          },
          exit: { opacity: 0, transition: { duration: 0.15 } },
        }
    return { wrap, word, underline }
  }, [reduce])

  const word = texts[Math.min(index, texts.length - 1)] ?? ''

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    if (!r.width || !r.height) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const handlePointerLeave = () => {
    setPaused(false)
    mx.set(0)
    my.set(0)
  }

  return (
    <span
      className={`relative inline-grid shrink-0 select-none [-mb:0.14em] ${className}`}
      style={{ gridTemplateAreas: '"slot"' }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={handlePointerLeave}
    >
      {/* Screen-reader text + constant-size sizer (widest word wins the slot) */}
      <span className="sr-only">{word}</span>
      {texts.map(t => (
        <span
          key={t}
          aria-hidden="true"
          className="invisible whitespace-nowrap pb-[0.14em] leading-[1.12]"
          style={{ gridArea: 'slot' }}
        >
          {t}
        </span>
      ))}

      {/* 3D tilt stage — the whole slot lives in perspective space and
          leans toward the cursor; children keep their own flip animation. */}
      <motion.span
        className="pointer-events-none absolute inset-0"
        style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      >
        {/* Pulsing ambience glow behind the word */}
        <motion.span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[0.95em] w-[78%] rounded-full bg-gradient-to-r from-indigo-500/45 via-cyan-400/40 to-fuchsia-500/45 blur-2xl"
          style={{ x: '-50%', y: '-50%' }}
          animate={reduce ? { opacity: 0.55 } : { opacity: [0.45, 0.85, 0.45], scale: [1, 1.1, 1] }}
          transition={reduce ? { duration: 0.3 } : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Floating sparkle dots drifting around the slot */}
        {SPARKLES.map(s => (
          <span
            key={s.className}
            aria-hidden="true"
            className={`animate-float-y absolute rounded-full ${s.className}`}
            style={{ animationDelay: s.delay }}
          />
        ))}

        {/* Single-word masked stage — mode="wait" means only one word exists
            in the DOM at any moment, so overlapping words are impossible. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            className="absolute inset-0"
            variants={variants.wrap}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <span className="absolute inset-0 overflow-hidden pb-[0.14em]" style={{ perspective: 700 }}>
              <motion.span
                variants={variants.word}
                className="absolute left-0 top-0 whitespace-nowrap leading-[1.12] will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Extruded 3D body: shadow copies stacked at negative Z */}
                {DEPTH_LAYERS.map(l => (
                  <span
                    key={l.color}
                    aria-hidden="true"
                    className="absolute left-0 top-0 whitespace-nowrap leading-[1.12]"
                    style={{
                      color: l.color,
                      opacity: l.opacity,
                      transform: `translate3d(${l.dx}px, ${l.dy}px, ${l.dz}px)`,
                    }}
                  >
                    {word}
                  </span>
                ))}
                {/* Gradient face */}
                <span className="animate-gradient-pan relative bg-gradient-to-r from-indigo-300 via-cyan-300 to-fuchsia-300 bg-[length:220%_auto] bg-clip-text text-transparent">
                  {word}
                </span>
              </motion.span>
            </span>
            <motion.span
              variants={variants.underline}
              className="absolute bottom-0 left-0 h-[0.055em] w-full origin-left rounded-full bg-gradient-to-r from-indigo-400 via-cyan-300 to-fuchsia-400"
            />
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  )
}
