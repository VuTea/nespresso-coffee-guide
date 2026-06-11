import type { CoffeePod } from '../data/coffee'

function catClass(cat: CoffeePod['category']): string {
  if (cat.startsWith('Nespresso')) return 'cat-nespresso'
  if (cat.startsWith('Starbucks')) return 'cat-starbucks'
  if (cat.startsWith('Major')) return 'cat-designer'
  return 'cat-seasonal'
}

function IntensityBar({ value }: { value: number }) {
  return (
    <div className="intensity-bar">
      <span className="intensity-label">Intensity</span>
      <span className="intensity-segments">
        {Array.from({ length: 11 }, (_, i) => (
          <span
            key={i}
            className={`intensity-seg ${i < value ? 'filled' : ''}`}
          />
        ))}
      </span>
      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-espresso)' }}>
        {value}/11
      </span>
    </div>
  )
}

export default function PodCard({ pod }: { pod: CoffeePod }) {
  return (
    <div className={`pod-card ${catClass(pod.category)}`}>
      <div className="pod-name">{pod.name}</div>
      <div className="pod-meta">
        <span className="pod-category">{pod.category}</span>
        {pod.intensity && <IntensityBar value={pod.intensity} />}
      </div>
      {pod.notes && <div className="pod-notes">{pod.notes}</div>}
    </div>
  )
}
