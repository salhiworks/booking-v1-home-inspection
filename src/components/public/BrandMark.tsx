/** The mark: a level vial, the bubble between its two lines. Decorative: the business name beside it is the real label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 24" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="4" width="38" height="16" rx="2" fill="rgb(var(--vial))" stroke="rgb(var(--ink))" strokeWidth="1.75" />
      <path d="M12.5 4V20M27.5 4V20" stroke="rgb(var(--ink))" strokeWidth="1.75" />
      <circle cx="20" cy="12" r="4.75" fill="rgb(var(--paper))" stroke="rgb(var(--ink))" strokeWidth="1.75" />
    </svg>
  )
}
