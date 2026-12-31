import { memo } from 'react'
import type { Emotion } from './FloatingAIAssistant'

interface RobotMascotProps {
  emotion: Emotion
  blink: boolean
  pupil: { x: number; y: number }
  holding: boolean
  holdKey: number
}

/**
 * Full-body cute robot mascot (SVG, articulated arms/legs).
 * Animations are driven by CSS via the [data-bot-mode] attribute on the
 * .bot-stage wrapper in FloatingAIAssistant (walk / idle / hold).
 * Memoized: parent re-renders (chat state, roaming) skip the SVG unless
 * face/walk props actually change — important for phone smoothness.
 */
const RobotMascot = memo(function RobotMascot({ emotion, blink, pupil, holding, holdKey }: RobotMascotProps) {
  const isPanic = emotion === 'panic'
  const leftEye = blink ? 'scaleY(0.12)' : isPanic ? 'scale(1.28)' : 'scaleY(1)'
  const rightEye = blink ? 'scaleY(0.12)' : isPanic ? 'scale(1.28)' : emotion === 'wink' ? 'scaleY(0.15)' : 'scaleY(1)'

  const browL =
    emotion === 'thinking' ? 'rotate(-14deg) translateY(1px)'
    : isPanic ? 'translateY(-3px)'
    : emotion === 'curious' ? 'translateY(-1.5px)'
    : undefined
  const browR =
    emotion === 'thinking' ? 'rotate(10deg) translateY(-1px)'
    : isPanic ? 'translateY(-3px)'
    : emotion === 'curious' ? 'translateY(-1.5px)'
    : undefined

  const mouth = {
    happy: <path d="M100,82 Q110,91 120,82" />,
    thinking: <path d="M102,86 Q110,82 118,86" />,
    curious: <path d="M102,84 Q110,90 118,84" />,
    listening: <path d="M104,85 Q110,88 116,85" />,
    speaking: <ellipse className="bot-mouth-talk" cx="110" cy="86" rx="5" ry="4.2" fill="#7dd3fc" stroke="none" />,
    idle: <path d="M103,85 Q110,88 117,85" />,
    wink: <path d="M99,82 Q108,90 118,81" />,
    panic: <circle cx="110" cy="86" r="4" />,
  }[emotion]

  return (
    <svg viewBox="0 0 220 228" className="bot-svg block h-auto w-full" role="img" aria-label="EduSphere AI robot assistant">
      <defs>
        <linearGradient id="botPearl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#e6edf7" />
          <stop offset="75%" stopColor="#b3c2da" />
          <stop offset="100%" stopColor="#93a7c4" />
        </linearGradient>
        <linearGradient id="botPearlDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7e0ec" />
          <stop offset="100%" stopColor="#8fa3bf" />
        </linearGradient>
        <radialGradient id="botFace" cx="50%" cy="32%" r="85%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#04060f" />
        </radialGradient>
        <radialGradient id="botCyan" cx="42%" cy="38%" r="75%">
          <stop offset="0%" stopColor="#cffafe" />
          <stop offset="45%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0891b2" />
        </radialGradient>
        <linearGradient id="botViolet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="botBookGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
        <filter id="botSoft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>

      {/* Ground shadow */}
      <ellipse className="bot-shadow" cx="110" cy="216" rx="54" ry="8" fill="#000" opacity="0.42" />

      {/* Legs (swing while walking) — same geometry/pivots as before */}
      <g className="bot-leg-l">
        <rect x="90" y="172" width="15" height="28" rx="7" fill="url(#botPearlDark)" />
        <rect x="82" y="196" width="29" height="12" rx="6" fill="url(#botPearlDark)" stroke="#64748b" strokeWidth="0.8" />
        <rect x="84" y="203.5" width="25" height="3.5" rx="1.75" fill="url(#botViolet)" opacity="0.9" />
        <ellipse cx="90" cy="200" rx="4" ry="1.6" fill="#ffffff" opacity="0.35" transform="rotate(-10 90 200)" />
      </g>
      <g className="bot-leg-r">
        <rect x="115" y="172" width="15" height="28" rx="7" fill="url(#botPearlDark)" />
        <rect x="109" y="196" width="29" height="12" rx="6" fill="url(#botPearlDark)" stroke="#64748b" strokeWidth="0.8" />
        <rect x="111" y="203.5" width="25" height="3.5" rx="1.75" fill="url(#botViolet)" opacity="0.9" />
        <ellipse cx="117" cy="200" rx="4" ry="1.6" fill="#ffffff" opacity="0.35" transform="rotate(-10 117 200)" />
      </g>

      {/* Torso */}
      <g>
        <rect x="99" y="104" width="22" height="12" rx="4" fill="#8fa3bf" />
        <rect x="70" y="112" width="80" height="64" rx="20" fill="url(#botPearl)" stroke="#8fa3bf" strokeWidth="1" />
        {/* Little bowtie at the neck */}
        <path d="M110,114 L95,107 L95,121 Z" fill="url(#botViolet)" stroke="#6d28d9" strokeWidth="0.7" />
        <path d="M110,114 L125,107 L125,121 Z" fill="url(#botViolet)" stroke="#6d28d9" strokeWidth="0.7" />
        <circle cx="110" cy="114" r="3.5" fill="#6d28d9" />
        <rect x="87" y="128" width="46" height="34" rx="12" fill="url(#botFace)" opacity="0.94" />
        {/* Glowing heart core */}
        <path
          className="bot-core"
          d="M110,154 C110,154 98,146 98,138 C98,132.5 102,129 106,129 C108.2,129 110,130.6 110,133 C110,130.6 111.8,129 114,129 C118,129 122,132.5 122,138 C122,146 110,154 110,154 Z"
          fill="url(#botCyan)"
        />
        <rect x="97" y="154" width="26" height="3" rx="1.5" fill="#22d3ee" opacity="0.5" />
        <rect x="86" y="168" width="48" height="12" rx="6" fill="url(#botPearlDark)" />
      </g>

      {/* Head */}
      <g className="bot-head">
        {/* Ear caps */}
        <circle cx="58" cy="72" r="10" fill="url(#botViolet)" stroke="#6d28d9" strokeWidth="0.8" />
        <circle className="bot-antenna" cx="58" cy="72" r="4" fill="url(#botCyan)" />
        <circle cx="162" cy="72" r="10" fill="url(#botViolet)" stroke="#6d28d9" strokeWidth="0.8" />
        <circle className="bot-antenna" cx="162" cy="72" r="4" fill="url(#botCyan)" />

        <rect x="60" y="32" width="100" height="78" rx="26" fill="url(#botPearl)" stroke="#8fa3bf" strokeWidth="1" />
        {/* Dome shine on the pearl shell */}
        <ellipse cx="94" cy="45" rx="28" ry="10" fill="#ffffff" opacity="0.2" transform="rotate(-14 94 45)" />
        <rect x="70" y="42" width="80" height="58" rx="19" fill="url(#botFace)" />
        <ellipse cx="92" cy="52" rx="16" ry="7" fill="#ffffff" opacity="0.13" transform="rotate(-18 92 52)" />

        {/* Antennae */}
        <line x1="76" y1="36" x2="71" y2="24" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
        <circle className="bot-antenna" cx="70" cy="21" r="4.5" fill="url(#botCyan)" />
        <line x1="144" y1="36" x2="149" y2="24" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
        <circle className="bot-antenna" cx="150" cy="21" r="4.5" fill="url(#botCyan)" />

        {/* Gold star hairclip */}
        <path
          d="M148,32 L150,37 L155,38 L151,41.5 L152.5,46.5 L148,43.5 L143.5,46.5 L145,41.5 L141,38 L146,37 Z"
          fill="#fbbf24"
          stroke="#b45309"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />

        {/* Brows */}
        <path className="bot-brow" style={{ transform: browL }} d="M85,54 Q94,49 103,54" fill="none" stroke="#67e8f9" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
        <path className="bot-brow" style={{ transform: browR }} d="M117,54 Q126,49 135,54" fill="none" stroke="#67e8f9" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />

        {/* Eyes (glow + pupil core follows the cursor + sparkle) */}
        <g className="bot-eye" style={{ transform: leftEye }}>
          <ellipse cx="94" cy="68" rx="6.5" ry="8" fill="url(#botCyan)" className="bot-eye-glow" />
          <circle cx="94" cy="68" r="2.6" fill="#ecfeff" style={{ transform: `translate(${pupil.x * 0.5}px, ${pupil.y * 0.5}px)` }} />
          <circle cx="91.8" cy="64.8" r="1.3" fill="#ffffff" opacity="0.95" />
        </g>
        <g className="bot-eye" style={{ transform: rightEye }}>
          <ellipse cx="126" cy="68" rx="6.5" ry="8" fill="url(#botCyan)" className="bot-eye-glow" />
          <circle cx="126" cy="68" r="2.6" fill="#ecfeff" style={{ transform: `translate(${pupil.x * 0.5}px, ${pupil.y * 0.5}px)` }} />
          <circle cx="123.8" cy="64.8" r="1.3" fill="#ffffff" opacity="0.95" />
        </g>

        {/* Cheeks */}
        <ellipse cx="82" cy="81" rx="6" ry="3.5" fill="#fb7185" opacity="0.65" filter="url(#botSoft)" />
        <ellipse cx="138" cy="81" rx="6" ry="3.5" fill="#fb7185" opacity="0.65" filter="url(#botSoft)" />

        {/* Mouth */}
        <g fill="none" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round">
          {mouth}
        </g>
      </g>

      {/* Book held overhead (hold routine only — wobbles, almost drops, catches) */}
      {holding && (
        <g key={holdKey} className="bot-book">
          <g transform="translate(78 20)">
            <rect width="64" height="38" rx="6" fill="url(#botBookGrad)" stroke="#3730a3" strokeWidth="1.5" />
            <rect x="7" y="4" width="53" height="30" rx="3" fill="#f8fafc" />
            {/* Cute face on the page */}
            <circle cx="20" cy="17" r="2.2" fill="#334155" />
            <circle cx="31" cy="17" r="2.2" fill="#334155" />
            <path d="M21,23 Q25.5,26.5 30,23" fill="none" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="15.5" cy="21" r="1.8" fill="#f9a8d4" opacity="0.8" />
            <circle cx="35.5" cy="21" r="1.8" fill="#f9a8d4" opacity="0.8" />
            {/* Text lines */}
            <rect x="41" y="10" width="19" height="3.5" rx="1.75" fill="#cbd5e1" />
            <rect x="41" y="18" width="19" height="3.5" rx="1.75" fill="#cbd5e1" />
            <rect x="41" y="26" width="12" height="3.5" rx="1.75" fill="#cbd5e1" />
            <path d="M52,4 h8 v15 l-4,-3.5 -4,3.5 z" fill="#f472b6" />
            <rect x="0" y="0" width="6" height="38" rx="3" fill="#000000" opacity="0.16" />
          </g>
        </g>
      )}

      {/* Left arm (swings while walking, raises overhead when holding) */}
      <g className="bot-arm-l">
        <g className="bot-arm-flail-l">
          <rect x="47" y="114" width="16" height="64" rx="8" fill="url(#botPearl)" stroke="#8fa3bf" strokeWidth="0.8" />
          <rect x="47" y="162" width="16" height="10" rx="4" fill="url(#botViolet)" />
          <circle cx="55" cy="182" r="9.5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="63" cy="177" r="3.8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
          <circle cx="63" cy="120" r="10" fill="url(#botPearlDark)" stroke="#8fa3bf" strokeWidth="0.8" />
        </g>
      </g>

      {/* Right arm */}
      <g className="bot-arm-r">
        <g className="bot-arm-flail-r">
          <rect x="157" y="114" width="16" height="64" rx="8" fill="url(#botPearl)" stroke="#8fa3bf" strokeWidth="0.8" />
          <rect x="157" y="162" width="16" height="10" rx="4" fill="url(#botViolet)" />
          <circle cx="165" cy="182" r="9.5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="157" cy="177" r="3.8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
          <circle cx="157" cy="120" r="10" fill="url(#botPearlDark)" stroke="#8fa3bf" strokeWidth="0.8" />
        </g>
      </g>
    </svg>
  )
})

export default RobotMascot
