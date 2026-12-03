export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="7" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold" />
      <path d="M10 9v14M16 9v14M16 9h6M22 9v8h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-gold" />
    </svg>
  );
}
