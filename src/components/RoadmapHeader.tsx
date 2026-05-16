import type { StatusFilter } from '../App'
import type { RoadmapStats } from '../lib/parseRoadmap'
import { cn } from '../lib/utils'

interface Props {
  stats: RoadmapStats
  filter: StatusFilter
  onFilterChange: (f: StatusFilter) => void
}

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'not-started', label: 'Not started' },
  { value: 'learning', label: 'Learning' },
  { value: 'done', label: 'Done' },
]

export function RoadmapHeader({ stats, filter, onFilterChange }: Props) {
  const pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6 py-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-600 mb-0.5">
              Helsinki · 2026
            </p>
            <h1 className="text-xl font-semibold text-zinc-100 leading-tight">
              AI Full-Stack Roadmap
            </h1>
          </div>
          <div className="text-right shrink-0">
            <p className="text-2xl font-bold text-zinc-100 leading-none">{pct}%</p>
            <p className="text-xs text-zinc-600 font-mono mt-0.5">complete</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #10b981, #34d399)',
              }}
            />
          </div>
          <div className="flex gap-4 mt-1.5 text-xs font-mono text-zinc-600">
            <span>{stats.done} done</span>
            {stats.learning > 0 && (
              <span className="text-amber-600">{stats.learning} learning</span>
            )}
            <span>{stats.notStarted} not started</span>
            <span className="ml-auto">{stats.total} total</span>
          </div>
        </div>

        <div className="flex gap-1.5">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={cn(
                'px-3 py-1 rounded-md text-sm font-medium transition-all duration-150',
                filter === f.value
                  ? 'bg-zinc-100 text-zinc-900'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/60'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
