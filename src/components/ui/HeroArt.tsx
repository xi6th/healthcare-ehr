import React from 'react'

/** The drawing beside the greeting: a chart on a clipboard, a stethoscope, medicine and a plant. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 180" className={className}>
      <ellipse cx="150" cy="168" rx="140" ry="8" fill="#0a3527" opacity=".1" />
      {/* plant */}
      <path d="M38 130C16 124 12 100 16 88c16 4 26 20 22 42zM40 128c-4-30 8-48 22-54 8 20 0 44-22 54z" fill="#5cbc92" />
      <path d="M22 130h36l-5 38H27z" fill="#d99a2b" />
      {/* clipboard */}
      <rect x="92" y="18" width="116" height="150" rx="12" fill="#0f4632" />
      <rect x="100" y="30" width="100" height="130" rx="7" fill="#fff" />
      <rect x="128" y="10" width="44" height="20" rx="7" fill="#c6f36b" />
      <path d="M150 52c-7-10-24-4-20 9 3 9 20 19 20 19s17-10 20-19c4-13-13-19-20-9z" fill="#d1493f" />
      <path d="M108 104h22l7-16 11 32 9-25 6 9h29" fill="none" stroke="#1f7a57" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {[132, 145].map((y) => <rect key={y} x="112" y={y} width={y > 140 ? 52 : 76} height="6" rx="3" fill="#dcefe5" />)}
      {/* stethoscope */}
      <path d="M222 34v34a22 22 0 0 0 44 0V34M244 90v26c0 34-42 40-52 12" fill="none" stroke="#1f7a57" strokeWidth="6" strokeLinecap="round" />
      <circle cx="222" cy="32" r="6" fill="#0a3527" /><circle cx="266" cy="32" r="6" fill="#0a3527" />
      <circle cx="190" cy="120" r="13" fill="#c6f36b" stroke="#0f4632" strokeWidth="5" />
      {/* medicine */}
      <rect x="240" y="124" width="36" height="44" rx="7" fill="#4a86e0" />
      <rect x="245" y="114" width="26" height="12" rx="3" fill="#0f4632" />
      <path d="M258 137v18m-9-9h18" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <rect x="66" y="153" width="30" height="14" rx="7" fill="#d1493f" /><rect x="66" y="153" width="15" height="14" rx="7" fill="#fff" />
    </svg>
  )
}
