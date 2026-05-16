import { useMemo, useState } from 'react'
import roadmapRaw from './roadmap.md?raw'
import { parseRoadmap, getRoadmapStats, type Status } from './lib/parseRoadmap'
import { RoadmapHeader } from './components/RoadmapHeader'
import { SectionBlock } from './components/SectionBlock'

export type StatusFilter = 'all' | Status

export default function App() {
  const roadmap = useMemo(() => parseRoadmap(roadmapRaw), [])
  const stats = useMemo(() => getRoadmapStats(roadmap), [roadmap])
  const [filter, setFilter] = useState<StatusFilter>('all')

  return (
    <div className="min-h-screen bg-zinc-950">
      <RoadmapHeader stats={stats} filter={filter} onFilterChange={setFilter} />
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-12">
        {roadmap.sections.map(section => (
          <SectionBlock key={section.name} section={section} filter={filter} />
        ))}
      </main>
      <footer className="text-center py-10 text-zinc-600 text-xs font-mono border-t border-zinc-900">
        Edit <code className="text-zinc-500">src/roadmap.md</code> to update your progress · Helsinki 2026
      </footer>
    </div>
  )
}
