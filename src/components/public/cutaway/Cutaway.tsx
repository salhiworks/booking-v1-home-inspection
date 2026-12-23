import type { CSSProperties } from 'react'
import { DRAWING, POINTS, type Point } from './points'
import { Drawing } from './Drawing'

/** The colors one chosen point lights up in the drawing: the part itself, and the space around it. */
export function litBy(n: number): CSSProperties {
  return {
    [`--k${n}`]: 'rgb(var(--vial))',
    [`--t${n}`]: 'rgb(var(--primary-tint))',
    ...(n === 6 ? { '--w6': 'rgb(var(--primary))' } : {}),
  } as CSSProperties
}

/**
 * The house in section, with the eight numbers on it. The numbers here are for a mouse or a finger:
 * keyboards and screen readers use the list beside the drawing, which does and says the same.
 */
export function Cutaway({ selected, onSelect }: { selected: number; onSelect: (n: number) => void }) {
  return (
    <figure className="hc-figure">
      <div className="hc-draw">
        <svg
          viewBox={`-10 0 ${DRAWING.width + 10} ${DRAWING.height}`}
          width={DRAWING.width + 10}
          height={DRAWING.height}
          role="img"
          aria-label="Drawing of a two-story house cut open from the roof to the crawl space, with the eight places the inspector looks at numbered."
          style={litBy(selected)}
          className="block h-full w-full"
        >
          <defs>
            <g id="cutaway">
              <Drawing />
            </g>
          </defs>
          <use href="#cutaway" />
        </svg>
        <div aria-hidden="true">
          {POINTS.map((p) => {
            const on = p.n === selected
            return (
              <button
                key={p.n}
                type="button"
                tabIndex={-1}
                onClick={() => onSelect(p.n)}
                className={`hc-pin ${on ? 'is-on' : ''}`}
                style={{ left: `calc(${p.at[0] + 10}px * var(--s))`, top: `calc(${p.at[1]}px * var(--s))` }}
              >
                <span className={`hc-no tnum ${on ? 'is-on' : ''}`}>{p.n}</span>
                {on && <span className={`hc-tag ${p.labelSide === 'left' ? 'is-left' : ''}`}>{p.name}</span>}
              </button>
            )
          })}
        </div>
      </div>
    </figure>
  )
}

/** One square of the same drawing, close up: phones show it beside the words. */
export function Detail({ point }: { point: Point }) {
  const [x, y, size] = point.crop
  return (
    <svg viewBox={`${x} ${y} ${size} ${size}`} width="96" height="96" aria-hidden="true" style={litBy(point.n)} className="hc-detail">
      <use href="#cutaway" />
    </svg>
  )
}
