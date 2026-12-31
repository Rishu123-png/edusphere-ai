import { useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

/**
 * Tilt — reusable 4D pointer-parallax wrapper.
 *
 * The child floats in real perspective space: moving the cursor over it
 * tilts the card toward the pointer with spring physics, and it lifts with
 * a soft scale on hover. An optional glare sheen follows the cursor, like
 * light sliding across glass. Touch pointers are ignored (no tilt on
 * mobile), and prefers-reduced-motion disables the effect entirely.
 */
export default function Tilt({
  children,
  className = '',
  maxTilt = 9,
  scale = 1.02,
  glare = false,
  radius = 24,
}: {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  scale?: number
  glare?: boolean
  radius?: number
}) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), { stiffness: 170, damping: 18, mass: 0.5 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt * 0.8, -maxTilt * 0.8]), { stiffness: 170, damping: 18, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [spot, setSpot] = useState({ x: 50, y: 50 })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    if (!r.width || !r.height) return
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    mx.set(px - 0.5)
    my.set(py - 0.5)
    setSpot({ x: px * 100, y: py * 100 })
  }

  const handleLeave = () => {
    setHover(false)
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      animate={{ scale: hover && !reduce ? scale : 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      onPointerMove={handleMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={handleLeave}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            borderRadius: radius,
            opacity: hover ? 1 : 0,
            background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.14), transparent 45%)`,
          }}
        />
      )}
    </motion.div>
  )
}
