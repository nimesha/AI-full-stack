export type Status = 'not-started' | 'learning' | 'done'
export type Priority = 'p1' | 'p2' | 'p3'
export type Category = 'fe' | 'be' | 'ai' | 'db' | 'cl' | 'dv' | 'soft' | 'pl'

export interface Skill {
  name: string
  status: Status
  priority: Priority
}

export interface Topic {
  number: string
  name: string
  category: Category
  contextNote?: string
  skills: Skill[]
}

export interface Section {
  name: string
  category: Category
  topics: Topic[]
}

export interface Roadmap {
  title: string
  sections: Section[]
}

export interface RoadmapStats {
  total: number
  done: number
  learning: number
  notStarted: number
}

const SECTION_CATEGORIES: Record<string, Category> = {
  'frontend': 'fe',
  'backend': 'be',
  'database': 'db',
  'ai engineering': 'ai',
  'devops & tooling': 'dv',
  'cloud': 'cl',
  'platforms': 'pl',
  'career & portfolio': 'soft',
}

function inferCategory(sectionName: string): Category {
  const key = sectionName.toLowerCase().split('·')[0].trim()
  return SECTION_CATEGORIES[key] ?? 'soft'
}

function parseStatus(char: string): Status {
  if (char === 'x') return 'done'
  if (char === '~') return 'learning'
  return 'not-started'
}

export function parseRoadmap(content: string): Roadmap {
  const lines = content.split('\n')
  const roadmap: Roadmap = { title: '', sections: [] }

  let currentSection: Section | null = null
  let currentTopic: Topic | null = null
  let currentPriority: Priority | null = null

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue

    if (trimmed.startsWith('# ')) {
      roadmap.title = trimmed.slice(2)
      continue
    }

    if (trimmed.startsWith('## ')) {
      const name = trimmed.slice(3)
      currentSection = { name, category: inferCategory(name), topics: [] }
      roadmap.sections.push(currentSection)
      currentTopic = null
      currentPriority = null
      continue
    }

    const topicMatch = trimmed.match(/^### (\d+)\. (.+)$/)
    if (topicMatch && currentSection) {
      currentTopic = {
        number: topicMatch[1],
        name: topicMatch[2],
        category: currentSection.category,
        skills: [],
      }
      currentSection.topics.push(currentTopic)
      currentPriority = null
      continue
    }

    // Optional per-topic category override (e.g. card 25 File storage)
    const catMatch = trimmed.match(/^category:\s*(\w+)$/)
    if (catMatch && currentTopic && currentPriority === null) {
      currentTopic.category = catMatch[1] as Category
      continue
    }

    if (trimmed.startsWith('> ') && currentTopic && currentPriority === null) {
      currentTopic.contextNote = trimmed.slice(2)
      continue
    }

    if (/^\*\*P1/.test(trimmed)) { currentPriority = 'p1'; continue }
    if (/^\*\*P2/.test(trimmed)) { currentPriority = 'p2'; continue }
    if (/^\*\*P3/.test(trimmed)) { currentPriority = 'p3'; continue }

    const skillMatch = trimmed.match(/^- \[([x~ ])\] (.+)$/)
    if (skillMatch && currentTopic && currentPriority) {
      currentTopic.skills.push({
        name: skillMatch[2],
        status: parseStatus(skillMatch[1]),
        priority: currentPriority,
      })
    }
  }

  return roadmap
}

export function getRoadmapStats(roadmap: Roadmap): RoadmapStats {
  let total = 0, done = 0, learning = 0
  for (const section of roadmap.sections) {
    for (const topic of section.topics) {
      for (const skill of topic.skills) {
        total++
        if (skill.status === 'done') done++
        else if (skill.status === 'learning') learning++
      }
    }
  }
  return { total, done, learning, notStarted: total - done - learning }
}

export function getTopicStats(topic: Topic) {
  const total = topic.skills.length
  const done = topic.skills.filter(s => s.status === 'done').length
  const learning = topic.skills.filter(s => s.status === 'learning').length
  return { total, done, learning }
}
