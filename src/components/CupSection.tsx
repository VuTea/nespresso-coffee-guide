import type { CupSizeGroup } from '../data/coffee'
import PodCard from './PodCard'

export default function CupSection({ group }: { group: CupSizeGroup }) {
  if (group.pods.length === 0) return null

  return (
    <section className="cup-section">
      <div className="cup-header">
        <h2>{group.name}</h2>
        <span className="cup-volume">{group.volumeMl}</span>
        <span className="cup-count">{group.pods.length} pods</span>
      </div>
      <div className="pods-grid">
        {group.pods.map((pod, i) => (
          <PodCard key={`${pod.name}-${i}`} pod={pod} />
        ))}
      </div>
    </section>
  )
}
