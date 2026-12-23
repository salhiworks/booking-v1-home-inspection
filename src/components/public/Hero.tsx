import { useState } from 'react'
import { useBusiness } from '@/hooks/useBusiness'
import { formatFee } from '@/lib/serviceFacts'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { ServiceName } from '@/components/ServiceName'
import { onSite } from './Services'
import { Cutaway, Detail } from './cutaway/Cutaway'
import { POINTS } from './cutaway/points'

/**
 * The first screen and the cutaway are one composition: the house enters on the right, roof first, and
 * runs down the page beside the list. The last point sits below the ground line, with the crawl space.
 */
export function Hero() {
  const { services } = useBusiness()
  const [selected, setSelected] = useState(1)
  const first = services[0]
  const fee = first ? formatFee(first.price) : null

  return (
    <div className="hc">
      <section id="top" aria-labelledby="hero-title" className="hc-intro wrap scroll-mt-24">
        <h1 id="hero-title" className="hc-title">
          <span className="block">The whole house,</span> <span className="block">from the roof to</span>{' '}
          <span className="block">the crawl space.</span>
        </h1>
        <div className="hc-copy">
          <p className="mt-6 text-[17px] leading-[1.5] text-ink-muted lg:mt-8 lg:text-[19px]">
            Book a home inspection before you close. One careful visit, top to bottom, and a written report of what was found.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4 lg:mt-8">
            <a
              href="#book"
              onClick={(e) => {
                const book = document.getElementById('book')
                if (!book) return
                e.preventDefault()
                scrollThenFocus(book, document.getElementById('book-title'))
              }}
              className="btn-primary h-[54px] w-full px-7 text-[17px] sm:w-auto"
            >
              Book an inspection
            </a>
            {/* What it takes and what it costs, from the first inspection in the dashboard. */}
            <p className="min-h-[44px] min-w-0 max-w-[15rem] text-[15px] leading-[1.45]">
              {first && (
                <>
                  <span className="block break-words font-semibold">
                    <ServiceName name={first.name} />
                  </span>
                  <span className="tnum block text-ink-muted">
                    {onSite(first.duration_minutes)}
                    {fee ? `, ${fee}` : ''}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      <Cutaway selected={selected} onSelect={setSelected} />

      <section aria-labelledby="points-title" className="hc-points wrap">
        <div className="hc-copy">
          <h2 id="points-title" className="text-[32px] lg:text-[40px]">
            What the inspector looks at
          </h2>
          <p className="mt-3 text-[16px] text-ink-muted">The numbers match the drawing. Choose one to see the part.</p>
          <ol className="hc-list">
            {POINTS.map((p) => {
              const on = p.n === selected
              return (
                <li key={p.n} className="hc-item">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelected(p.n)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setSelected(p.n)}
                    className="hc-row"
                  >
                    <span className={`hc-no tnum ${on ? 'is-on' : ''}`}>{p.n}</span>
                    <span className="min-w-0">
                      <span className="block font-display text-[20px] font-bold leading-[1.25] tracking-[-0.01em]">{p.name}</span>
                      <span className="mt-1 block text-[16px] leading-[1.45] text-ink-muted">{p.text}</span>
                    </span>
                    <Detail point={p} />
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </div>
  )
}
