export function LotusSVG({ className }) {
  return (
    <svg viewBox="-110 -110 220 220" className={className} aria-hidden="true" fill="currentColor">
      {[0,45,90,135,180,225,270,315].map(deg => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d="M0,-96 C24,-58 24,-24 0,0 C-24,-24 -24,-58 0,-96" opacity="0.55" />
        </g>
      ))}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map(deg => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d="M0,-60 C14,-38 14,-16 0,0 C-14,-16 -14,-38 0,-60" opacity="0.40" />
        </g>
      ))}
      <circle cx="0" cy="0" r="15" opacity="0.55" />
      <circle cx="0" cy="0" r="7" opacity="0.35" />
    </svg>
  );
}

export default function LotusBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Page base background */}
      <div className="absolute inset-0 bg-paper" />

      {/* Top-right large */}
      <div className="absolute -top-28 -right-28 text-saffron" style={{ opacity: 0.09 }}>
        <LotusSVG className="w-[520px] h-[520px]" />
      </div>

      {/* Bottom-left large */}
      <div className="absolute -bottom-24 -left-24 text-gold" style={{ opacity: 0.09 }}>
        <LotusSVG className="w-[420px] h-[420px]" />
      </div>

      {/* Mid-right */}
      <div className="absolute top-[55%] -right-12 text-saffron" style={{ opacity: 0.06 }}>
        <LotusSVG className="w-[260px] h-[260px]" />
      </div>

      {/* Mid-left */}
      <div className="absolute top-[30%] -left-14 text-gold" style={{ opacity: 0.06 }}>
        <LotusSVG className="w-[240px] h-[240px]" />
      </div>
    </div>
  );
}
