import { Check, Circle, BookOpen } from 'lucide-react'
import type { Skill } from '../lib/parseRoadmap'
import { cn } from '../lib/utils'

interface Props {
  skill: Skill
}

const STATUS_STYLES = {
  done:         'bg-emerald-950/50 text-emerald-300 border-emerald-900/50',
  learning:     'bg-amber-950/50 text-amber-300 border-amber-900/50',
  'not-started':'bg-zinc-800/40 text-zinc-500 border-zinc-700/40',
}

export function SkillPill({ skill }: Props) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs border transition-colors',
      STATUS_STYLES[skill.status]
    )}>
      {skill.status === 'done'        && <Check     className="w-2.5 h-2.5 shrink-0" />}
      {skill.status === 'learning'    && <BookOpen  className="w-2.5 h-2.5 shrink-0" />}
      {skill.status === 'not-started' && <Circle    className="w-2.5 h-2.5 shrink-0 opacity-30" />}
      {skill.name}
    </span>
  )
}
