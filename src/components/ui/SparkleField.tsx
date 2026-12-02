import type { CSSProperties } from 'react'

const stars = [
  [9, 14, 26, 0], [27, 8, 13, 1.5], [45, 23, 20, 0.6], [74, 12, 31, 2.1],
  [91, 34, 16, 0.9], [63, 46, 11, 2.7], [34, 65, 22, 1.8], [83, 72, 27, 0.3],
  [15, 85, 12, 2.4], [58, 91, 17, 1.2],
]

export function SparkleField() {
  return <div className="sparkle-field" aria-hidden="true">
    {stars.map(([x, y, size, delay], index) => <span key={index} className="sparkle" style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, '--twinkle-delay': `${-delay}s` } as CSSProperties}>
      <svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 0c1.4 11.3 4.7 14.6 16 16-11.3 1.4-14.6 4.7-16 16C14.6 20.7 11.3 17.4 0 16 11.3 14.6 14.6 11.3 16 0Z" /><circle cx="16" cy="16" r="1.8" fill="#fff9eb" /></svg>
    </span>)}
  </div>
}
