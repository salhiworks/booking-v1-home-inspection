import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'

const FRACTIONS: Record<number, string> = { 15: '¼', 30: '½', 45: '¾' }

/** Time at the house in words: "3 hours", "2½ hours", "1 hour", "30 minutes". */
export function onSite(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return ''
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m} minutes`
  if (!m) return h === 1 ? '1 hour' : `${h} hours`
  return FRACTIONS[m] ? `${h}${FRACTIONS[m]} hours` : `${h} hr ${m} min`
}

/**
 * Inspections as a specification table: name and sentence, hours on site, price, "Book". The first one in
 * the dashboard is set larger. Works with one row, with twelve, and with long names.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-band">
      <div className="wrap pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-end">
          <h2 id="services-title" className="text-[40px] lg:col-span-7 lg:text-[64px]">
            Inspections and prices
          </h2>
          <p className="max-w-[34rem] text-[16px] text-ink-muted lg:col-span-5 lg:pb-2">
            An inspection is a visual look at the house on one day. It is not a warranty, and it cannot see behind finished walls.
          </p>
        </div>

        {setup === 'loading' ? (
          <div className="mt-10 border-t-2 border-ink" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the services…
            </span>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="border-b border-line py-6">
                <div className="h-14 w-2/3 animate-pulse bg-line/60" />
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-10 border-t-2 border-ink pt-6">
            <p>{setup !== 'ready' ? 'The list of services will appear here soon.' : 'No services are open for online booking right now.'}</p>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary mt-4">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <>
            <div className="spec-row mt-10 hidden pb-3 text-[14px] text-ink-muted md:grid lg:mt-14" aria-hidden="true">
              <span>Inspection</span>
              <span>Hours on site</span>
              <span>Price</span>
            </div>
            <ul className="mt-8 border-t-2 border-ink md:mt-0">
              {services.map((s, i) => {
                const lead = i === 0
                return (
                  <li key={s.id} className={`spec-row border-b ${lead ? 'border-ink py-7 lg:py-10' : 'border-rule py-6'}`}>
                    <div className="min-w-0 max-md:col-span-2">
                      <h3 className={`break-words ${lead ? 'text-[28px] lg:text-[40px]' : 'text-[22px] leading-[1.15] lg:text-[24px]'}`}>
                        <ServiceName name={s.name} />
                      </h3>
                      {s.description && (
                        <p className={`mt-2 max-w-[36rem] text-ink-muted ${lead ? 'text-[17px] lg:text-[18px]' : 'text-[16px]'}`}>{s.description}</p>
                      )}
                    </div>
                    <p className={`tnum max-md:col-start-1 max-md:row-start-2 ${lead ? 'text-[20px] md:text-[22px] lg:text-[26px]' : 'text-[18px] lg:text-[20px]'}`}>
                      <span className="sr-only">Hours on site: </span>
                      {onSite(s.duration_minutes)}
                      <span className="md:hidden">
                        <span className="sr-only">. Price: </span>
                        <span aria-hidden="true" className="px-2 text-ink-muted">
                          /
                        </span>
                        <span className="font-bold">{formatFee(s.price) ?? 'Price on request'}</span>
                      </span>
                    </p>
                    <p className={`tnum hidden font-bold md:block ${lead ? 'text-[22px] lg:text-[26px]' : 'text-[18px] lg:text-[20px]'}`}>
                      <span className="sr-only">Price: </span>
                      {formatFee(s.price) ?? 'Price on request'}
                    </p>
                    <button
                      type="button"
                      onClick={() => requestBooking({ serviceId: s.id })}
                      className={`${lead ? 'btn-primary' : 'btn-secondary'} min-w-[96px] max-md:col-start-2 max-md:row-start-2 md:justify-self-end`}
                      aria-label={`Book ${s.name}`}
                    >
                      Book
                    </button>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
