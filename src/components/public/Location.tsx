import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { todayStatus } from '@/lib/openStatus'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'
import { images } from '@/data/images'
import { BrandMark } from './BrandMark'

/** Hours as a plain list with today marked by the level, then the contact details. All from the dashboard. */
export function Location() {
  const { hours, blocked, timeZone } = useBusiness()
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  const status = todayStatus(hours, blocked, timeZone)

  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-20 border-t border-line">
      <div className="loc-grid">
        <img
          src={images.eave.src}
          srcSet={images.eave.srcSet}
          sizes="(min-width: 1024px) 40vw, 100vw"
          width={1000}
          height={1333}
          alt={images.eave.alt}
          loading="lazy"
          className="loc-photo"
        />
        <div className="loc-text">
          <h2 id="location-title" className="text-[40px] lg:text-[48px]">
            Hours and location
          </h2>
          {status && <p className="tnum mt-3 text-[17px] text-ink-muted">{status}</p>}

          {loading ? (
            <div className="mt-8 space-y-2" aria-hidden="true">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="skeleton h-10" />
              ))}
            </div>
          ) : !known ? (
            <p className="mt-8 text-ink-muted">Opening hours will be published soon.</p>
          ) : (
            <table className="mt-8 w-full border-t-2 border-ink text-left text-[17px]">
              <caption className="sr-only">Opening hours, Monday to Sunday, in the business’s local time</caption>
              <tbody>
                {days.map((d) => (
                  <tr key={d.dow} className={`border-b border-line ${d.isToday ? 'font-bold' : ''}`}>
                    <th scope="row" className={`py-3 ${d.isToday ? 'font-bold' : 'font-normal'}`}>
                      <span className="flex flex-wrap items-center gap-x-3">
                        {d.name}
                        {d.isToday && (
                          <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                            <BrandMark className="h-[18px] w-[30px]" />
                            Today
                          </span>
                        )}
                      </span>
                    </th>
                    <td className={`tnum whitespace-nowrap py-3 text-right ${d.open ? '' : 'text-ink-muted'}`}>
                      {d.open ? `${d.opens} – ${d.closes}` : 'Closed'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!loading && closures.length > 0 && (
            <div className="mt-6">
              <h3 className="text-[17px]">Closed on</h3>
              <ul className="mt-1 text-[16px]">
                {closures.map((b) => (
                  <li key={b.id} className="flex flex-wrap justify-between gap-x-6 py-1.5">
                    <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                    {b.reason && <span className="text-ink-muted">{b.reason}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!loading && (address || phone || email) && (
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {address && (
                <div className="min-w-0">
                  <p className="max-w-[16rem] break-words text-[19px] leading-[1.4]">{address}</p>
                  <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link inline-flex min-h-[44px] items-center">
                    Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </div>
              )}
              <div className="min-w-0">
                {phone && (
                  <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-[24px] font-bold tracking-[-0.01em] hover:text-link sm:-mt-2" aria-label={`Call ${phone}`}>
                    {phone}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="link flex min-h-[44px] items-center break-all">
                    {email}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
