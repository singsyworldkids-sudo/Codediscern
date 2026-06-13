const ITEMS = [
  { text: 'SECURITY AUDIT', accent: false },
  { text: 'Code Clarity', accent: false },
  { text: 'DISCERNMENT ENGINE', accent: true },
  { text: 'Refactored', accent: false },
  { text: 'ZERO VULNERABILITIES', accent: false },
  { text: 'Production Ready', accent: false },
  { text: 'SCORECARD', accent: true },
  { text: 'Type Safety', accent: false },
  { text: 'RELIABILITY', accent: false },
  { text: 'Ship Confidently', accent: false },
]

export function Marquee() {
  return (
    <div className="border-y border-white/[0.04] bg-[#080808] overflow-hidden py-4">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className={`inline-block px-10 text-sm font-bold uppercase tracking-[3px] font-display ${
              item.accent ? 'text-[#C8FF00]/30' : 'text-white/[0.12]'
            }`}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}
