import { useEffect, useId, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Inspections' },
  { href: '#before', label: 'After the inspection' },
  { href: '#location', label: 'Hours & location' },
]

export function SiteHeader() {
  const { setup } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page">
      <div className="wrap flex min-h-[64px] lg:min-h-[72px] items-center justify-between gap-3 py-2">
        {/* The full business name, never cut off: it wraps to a second line on the narrowest phones. */}
        <a href="#top" className="flex min-h-[44px] min-w-0 items-center gap-3">
          <BrandMark className="h-auto w-8 shrink-0 min-[360px]:w-10" />
          <span className="break-words font-display text-[17px] font-bold leading-[1.15] tracking-[-0.015em] text-ink min-[360px]:text-[18px] lg:text-[20px]">
            {name || (setup === 'loading' ? '' : SITE.fallbackName)}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-[44px] items-center whitespace-nowrap px-2.5 text-[16px] text-ink underline-offset-[6px] hover:underline xl:px-3.5">
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-2 whitespace-nowrap xl:ml-3">
            Book an inspection
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {phone && (
            <a href={telHref(phone)} className="btn-quiet h-11 w-11 px-0 sm:hidden" aria-label={`Call ${phone}`}>
              <Phone size={19} aria-hidden="true" />
            </a>
          )}
          <a href="#book" className="btn-primary hidden whitespace-nowrap px-4 sm:inline-flex">
            Book an inspection
          </a>
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0 text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center border-b border-line text-[18px] text-ink last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
            Book an inspection
          </a>
        </nav>
      </div>
    </header>
  )
}
