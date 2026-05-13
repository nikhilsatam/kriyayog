export default function SacredGeometry({ className = '' }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sg-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFCF00" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#d2391a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#d2391a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="170" fill="url(#sg-glow)" />
      <g fill="none" stroke="#d2391a" strokeOpacity="0.35" strokeWidth="0.6">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return <circle key={i} cx={200 + Math.cos(a) * 50} cy={200 + Math.sin(a) * 50} r="80" />;
        })}
        <circle cx="200" cy="200" r="80" />
        <circle cx="200" cy="200" r="140" strokeOpacity="0.5" />
        <circle cx="200" cy="200" r="170" strokeOpacity="0.25" />
      </g>
    </svg>
  );
}
