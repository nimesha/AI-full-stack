import type { StatusFilter } from '../App'
import type { Section } from '../lib/parseRoadmap'
import { TopicCard } from './TopicCard'

interface Props {
  section: Section
  filter: StatusFilter
}

export function SectionBlock({ section, filter }: Props) {
  const visibleTopics = section.topics.filter(topic =>
    filter === 'all' || topic.skills.some(s => s.status === filter)
  )

  if (visibleTopics.length === 0) return null

  const totalSkills = section.topics.reduce((n, t) => n + t.skills.length, 0)
  const doneSkills = section.topics.reduce(
    (n, t) => n + t.skills.filter(s => s.status === 'done').length,
    0
  )

  return (
    <section>
      <div className="flex items-center gap-3 mb-3">
        <h2 className="text-xs font-mono font-medium uppercase tracking-[0.12em] text-zinc-500">
          {section.name}
        </h2>
        <div className="flex-1 h-px bg-zinc-900" />
        <span className="text-xs font-mono text-zinc-700">
          {doneSkills}/{totalSkills}
        </span>
      </div>

      <div className="space-y-2">
        {visibleTopics.map(topic => (
          <TopicCard key={topic.number} topic={topic} filter={filter} />
        ))}
      </div>
    </section>
  )
}
