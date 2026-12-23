import { images } from '@/data/images'

/** What happens after the visit. Plain, honest, easy for the owner to edit here. No delivery time is promised. */
const STEPS = [
  { title: 'Walk through it together', body: 'At the house, the inspector goes over the main points with you and answers questions on the spot.' },
  { title: 'Hear when to expect the report', body: 'The inspector tells you when the written report will reach you, before leaving the house.' },
  { title: 'Read it, then call', body: 'If something in the report is not clear, call and talk it through.' },
]

/** The drawing's numbers on a real house, in percent of the photo. Change them if you change the photo. */
const MARKS: [n: number, x: number, y: number][] = [
  [1, 38.5, 18.4],
  [3, 18.4, 62],
  [5, 62.7, 32.4],
  [8, 12.4, 90.4],
]

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-20">
      <div className="photo-wrap">
        <figure>
          <div className="relative overflow-hidden">
            <img
              src={images.house.src}
              srcSet={images.house.srcSet}
              sizes="(min-width: 1216px) 1152px, 100vw"
              width={1920}
              height={1200}
              alt={images.house.alt}
              loading="lazy"
              className="block h-auto w-full"
            />
            {MARKS.map(([n, x, y]) => (
              <span key={n} aria-hidden="true" className="hc-no tnum absolute max-md:h-[26px] max-md:w-[26px] max-md:text-[14px] -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                {n}
              </span>
            ))}
          </div>
          <figcaption className="px-4 pt-3 text-[15px] text-ink-muted sm:px-0">
            The same numbers on a real house: roof 1, downspout 3, windows 5, foundation 8.
          </figcaption>
        </figure>
      </div>
      <div className="wrap grid grid-cols-1 gap-x-8 gap-y-8 pb-20 pt-14 lg:grid-cols-12 lg:pb-28 lg:pt-20">
        <h2 id="before-title" className="text-[40px] lg:col-span-4 lg:text-[48px]">
          After the inspection
        </h2>
        <ol className="lg:col-span-8">
          {STEPS.map((s) => (
            <li key={s.title} className="grid grid-cols-1 gap-x-8 gap-y-1.5 border-t border-line py-6 first:border-t-2 first:border-ink sm:grid-cols-2">
              <h3 className="text-[22px] lg:text-[24px]">{s.title}</h3>
              <p className="text-[16px] text-ink-muted lg:text-[17px]">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
