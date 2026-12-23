import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  return (
    <footer className="border-t-2 border-ink">
      <div className="wrap pb-8 pt-14 lg:pt-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          <BrandMark className="h-auto w-[72px] shrink-0 lg:w-[96px]" />
          <p className="break-words font-display text-[30px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[36px] lg:text-[52px]">
            {name || SITE.fallbackName}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-6 text-[16px] sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            {address && (
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center break-words underline-offset-4 hover:underline">
                {address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            )}
          </div>
          <div className="min-w-0 lg:col-span-3">
            {phone && (
              <a href={telHref(phone)} className="tnum flex min-h-[44px] items-center underline-offset-4 hover:underline">
                {phone}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="flex min-h-[44px] items-center break-all underline-offset-4 hover:underline">
                {email}
              </a>
            )}
          </div>
          <ul className="pt-2.5 sm:col-span-2 lg:col-span-4">
            {groups.map((g) => (
              <li key={g.label} className="flex justify-between gap-x-6 pb-2">
                <span>{g.label}</span>
                <span className="tnum whitespace-nowrap">{g.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-line pt-3 text-[15px] text-ink-muted">
          <p>
            © {new Date().getFullYear()} {name || SITE.fallbackName}
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
            Owner sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
