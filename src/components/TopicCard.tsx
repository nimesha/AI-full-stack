import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { StatusFilter } from '../App'
import type { Topic, Priority } from '../lib/parseRoadmap'
import { getTopicStats } from '../lib/parseRoadmap'
import { cn } from '../lib/utils'
import { SkillPill } from './SkillPill'

const CAT_STYLES: Record<string, string> = {
  fe:   'text-blue-400 bg-blue-950/40 border-blue-900/60',
  be:   'text-emerald-400 bg-emerald-950/40 border-emerald-900/60',
  ai:   'text-violet-400 bg-violet-950/40 border-violet-900/60',
  db:   'text-amber-400 bg-amber-950/40 border-amber-900/60',
  cl:   'text-sky-400 bg-sky-950/40 border-sky-900/60',
  dv:   'text-rose-400 bg-rose-950/40 border-rose-900/60',
  soft: 'text-zinc-400 bg-zinc-800/40 border-zinc-700/60',
  pl:   'text-purple-400 bg-purple-950/40 border-purple-900/60',
}

const CAT_LABELS: Record<string, string> = {
  fe: 'Frontend', be: 'Backend', ai: 'AI',
  db: 'Database', cl: 'Cloud', dv: 'DevOps',
  soft: 'Career', pl: 'Platform',
}

const PRIORITY_STYLES: Record<Priority, string> = {
  p1: 'text-emerald-500',
  p2: 'text-sky-500',
  p3: 'text-zinc-600',
}

const PRIORITY_LABELS: Record<Priority, string> = {
  p1: 'P1', p2: 'P2', p3: 'P3',
}

const PRIORITIES: Priority[] = ['p1', 'p2', 'p3']

interface Props {
  topic: Topic
  filter: StatusFilter
}

export function TopicCard({ topic, filter }: Props) {
  const [expanded, setExpanded] = useState(true)
  const { total, done, learning } = getTopicStats(topic)
  const pct = total > 0 ? (done / total) * 100 : 0

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden">
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full text-left px-4 py-3 flex items-center gap-2.5 hover:bg-zinc-800/30 transition-colors group"
      >
        <span className="text-zinc-700 font-mono text-xs w-5 shrink-0">{topic.number}</span>

        <span className="flex-1 text-base font-medium text-zinc-200 group-hover:text-zinc-100 transition-colors">
          {topic.name}
        </span>

        <span className={cn(
          'text-[10px] font-mono px-1.5 py-0.5 rounded border shrink-0',
          CAT_STYLES[topic.category]
        )}>
          {CAT_LABELS[topic.category]}
        </span>

        {learning > 0 && (
          <span className="text-xs font-mono text-amber-500/80 shrink-0">
            {learning}~
          </span>
        )}

        <span className="text-xs font-mono text-zinc-700 shrink-0 tabular-nums">
          {done}/{total}
        </span>

        <ChevronDown className={cn(
          'w-3.5 h-3.5 text-zinc-700 transition-transform duration-200 shrink-0',
          expanded && 'rotate-180'
        )} />
      </button>

      {pct > 0 && (
        <div className="h-px bg-zinc-800">
          <div
            className="h-full bg-emerald-700/60 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      )}

      {expanded && (
        <div className="px-4 pt-3 pb-4 space-y-4">
          {topic.contextNote && (
            <p className="text-xs text-zinc-500 bg-zinc-800/40 border border-zinc-800 rounded-lg px-3 py-2 leading-relaxed italic">
              {topic.contextNote}
            </p>
          )}

          {PRIORITIES.map(priority => {
            const skills = topic.skills.filter(s => {
              if (s.priority !== priority) return false
              return filter === 'all' || s.status === filter
            })
            if (skills.length === 0) return null

            return (
              <div key={priority}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={cn(
                    'text-[10px] font-mono font-semibold uppercase tracking-widest',
                    PRIORITY_STYLES[priority]
                  )}>
                    {PRIORITY_LABELS[priority]}
                  </span>
                  <div className="flex-1 h-px bg-zinc-800/80" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map(skill => (
                    <SkillPill key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
