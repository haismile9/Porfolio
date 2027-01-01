export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 74" className={`noel-only ${className}`}>
      <path d="M14 56 Q24 8 58 6 Q86 10 90 42 Q76 28 70 30 Q80 42 82 56Z" fill="#D0312D" />
      <path d="M58 6 Q86 10 90 42 Q76 28 70 30 Q68 16 58 6Z" fill="#A82420" />
      <rect x="6" y="52" width="84" height="18" rx="9" fill="#FFFFFF" />
      <circle cx="90" cy="44" r="9" fill="#FFFFFF" />
    </svg>
  )
}
