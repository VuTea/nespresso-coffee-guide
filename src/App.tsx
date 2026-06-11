import { useMemo, useState } from 'react'
import {
  type CoffeePod,
  CATEGORIES,
  CUP_SIZES,
  coffeeRawData,
  getCoffeeByCupSize,
} from './data/coffee'
import CupSection from './components/CupSection'

const INTENSITY_RANGES = [
  { label: 'Mild (1–4)', min: 1, max: 4 },
  { label: 'Medium (5–7)', min: 5, max: 7 },
  { label: 'Strong (8–11)', min: 8, max: 11 },
  { label: 'Decaf', decaf: true },
] as const

function matchSearch(pod: CoffeePod, q: string): boolean {
  if (!q.trim()) return true
  const lower = q.toLowerCase()
  return (
    pod.name.toLowerCase().includes(lower) ||
    pod.category.toLowerCase().includes(lower) ||
    pod.cupSize.toLowerCase().includes(lower) ||
    (pod.notes ?? '').toLowerCase().includes(lower)
  )
}

export default function App() {
  const [search, setSearch] = useState('')
  const [activeCategories, setActiveCategories] = useState<Set<string>>(new Set())
  const [activeIntensity, setActiveIntensity] = useState<string | null>(null)
  const [activeCupSize, setActiveCupSize] = useState<string | null>(null)

  const toggleCategory = (c: string) => {
    setActiveCategories((prev) => {
      const next = new Set(prev)
      if (next.has(c)) next.delete(c); else next.add(c)
      return next
    })
  }

  const toggleIntensity = (key: string) => {
    setActiveIntensity((prev) => (prev === key ? null : key))
  }

  const toggleCupSize = (name: string) => {
    setActiveCupSize((prev) => (prev === name ? null : name))
  }

  const filteredPods = useMemo(() => {
    let pods = coffeeRawData

    // Search
    if (search.trim()) {
      pods = pods.filter((p) => matchSearch(p, search))
    }

    // Category filter
    if (activeCategories.size > 0) {
      pods = pods.filter((p) => activeCategories.has(p.category))
    }

    // Intensity filter
    if (activeIntensity) {
      if (activeIntensity === 'Decaf') {
        pods = pods.filter((p) =>
          (p.notes ?? '').toLowerCase().includes('decaf') ||
          p.name.toLowerCase().includes('decaf'),
        )
      } else {
        const range = INTENSITY_RANGES.find((r) => r.label === activeIntensity)
        if (range && 'min' in range && 'max' in range) {
          pods = pods.filter(
            (p) => p.intensity != null && p.intensity >= range.min && p.intensity <= range.max,
          )
        }
      }
    }

    // Cup size filter
    if (activeCupSize) {
      pods = pods.filter((p) => p.cupSize === activeCupSize)
    }

    return pods
  }, [search, activeCategories, activeIntensity, activeCupSize])

  const grouped = useMemo(() => {
    return CUP_SIZES.map((cup) => ({
      ...cup,
      pods: filteredPods.filter((p) => p.cupSize === cup.name),
    })).filter((g) => g.pods.length > 0)
  }, [filteredPods])

  // Stats
  const stats = useMemo(() => {
    const withIntensity = filteredPods.filter((p) => p.intensity != null)
    const avgIntensity =
      withIntensity.length > 0
        ? (withIntensity.reduce((s, p) => s + p.intensity!, 0) / withIntensity.length).toFixed(1)
        : '—'
    const decafs = filteredPods.filter(
      (p) => (p.notes ?? '').toLowerCase().includes('decaf') || p.name.toLowerCase().includes('decaf')
    ).length
    return { total: filteredPods.length, avgIntensity, decafs, cupSizes: grouped.length }
  }, [filteredPods, grouped])

  const hasActiveFilters = search || activeCategories.size > 0 || activeIntensity || activeCupSize

  const clearFilters = () => {
    setSearch('')
    setActiveCategories(new Set())
    setActiveIntensity(null)
    setActiveCupSize(null)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>☕ Nespresso Coffee Guide</h1>
        <p>Browse Vertuo-line pods by cup size, intensity &amp; brand</p>
      </header>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Pods</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.avgIntensity}</div>
          <div className="stat-label">Avg Intensity</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.decafs}</div>
          <div className="stat-label">Decaf Options</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.cupSizes}</div>
          <div className="stat-label">Cup Sizes</div>
        </div>
      </div>

      {/* Search */}
      <div style={{ marginTop: '1.25rem' }}>
        <div className="search-wrap">
          <input
            className="search-input"
            type="text"
            placeholder="Search pods, categories, notes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', alignSelf: 'center', fontWeight: 600 }}>
          Category:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-chip ${activeCategories.has(cat) ? 'active' : ''}`}
            onClick={() => toggleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filters">
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', alignSelf: 'center', fontWeight: 600 }}>
          Intensity:
        </span>
        {INTENSITY_RANGES.map((r) => (
          <button
            key={r.label}
            className={`filter-chip intensity ${activeIntensity === r.label ? 'active' : ''}`}
            onClick={() => toggleIntensity(r.label)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="filters">
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', alignSelf: 'center', fontWeight: 600 }}>
          Cup size:
        </span>
        {CUP_SIZES.map((cup) => (
          <button
            key={cup.name}
            className={`filter-chip ${activeCupSize === cup.name ? 'active' : ''}`}
            onClick={() => toggleCupSize(cup.name)}
          >
            {cup.name} ({cup.volumeMl})
          </button>
        ))}
      </div>

      {/* Clear */}
      {hasActiveFilters && (
        <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
          <button
            className="filter-chip"
            style={{ borderColor: 'var(--color-seasonal)', color: 'var(--color-seasonal)' }}
            onClick={clearFilters}
          >
            ✕ Clear all filters
          </button>
        </div>
      )}

      {/* Results */}
      <main className="main">
        {grouped.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🫗</div>
            <p>No pods match your filters. Try adjusting the search or clearing a filter.</p>
          </div>
        ) : activeCupSize ? (
          // Flat card grid when viewing a single cup size
          <div className="pods-grid">
            {filteredPods.map((pod, i) => (
              <div
                key={`${pod.name}-${i}`}
                className={`pod-card ${
                  pod.category.startsWith('Nespresso')
                    ? 'cat-nespresso'
                    : pod.category.startsWith('Starbucks')
                      ? 'cat-starbucks'
                      : pod.category.startsWith('Major')
                        ? 'cat-designer'
                        : 'cat-seasonal'
                }`}
              >
                <div className="pod-name">{pod.name}</div>
                <div className="pod-meta">
                  <span className="pod-category">{pod.category}</span>
                  {pod.intensity && (
                    <div className="intensity-bar">
                      <span className="intensity-label">Intensity</span>
                      <span className="intensity-segments">
                        {Array.from({ length: 11 }, (_, idx) => (
                          <span
                            key={idx}
                            className={`intensity-seg ${idx < pod.intensity! ? 'filled' : ''}`}
                          />
                        ))}
                      </span>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-espresso)' }}>
                        {pod.intensity}/11
                      </span>
                    </div>
                  )}
                </div>
                {pod.notes && <div className="pod-notes">{pod.notes}</div>}
              </div>
            ))}
          </div>
        ) : (
          // Grouped by cup size
          grouped.map((g) => <CupSection key={g.name} group={g} />)
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        Data sourced from Nespresso Coffee.xlsx · {coffeeRawData.length} total Vertuo-line pods catalogued
      </footer>
    </div>
  )
}
