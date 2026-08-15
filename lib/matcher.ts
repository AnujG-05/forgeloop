import { events, type ForgeEvent } from './events'

export type MatchResult = {
  event: ForgeEvent
  score: number
  percent: number
  matched: string[]
}

const TAG_WEIGHT = 5
const CATEGORY_WEIGHT = 3
const FEATURED_BONUS = 1

/**
 * Deterministic interest-based scoring. A tag hit is the strongest signal, a
 * category hit is a softer one, and featured events get a small tie-breaker.
 * Returns the matched interests so the UI can explain WHY an event ranked.
 */
export function scoreEvent(event: ForgeEvent, answers: string[]) {
  const matched: string[] = []
  let score = 0
  for (const answer of answers) {
    const key = answer.toLowerCase()
    if (event.tags.some((tag) => tag.toLowerCase() === key)) {
      score += TAG_WEIGHT
      matched.push(answer)
    } else if (event.category.toLowerCase().includes(key)) {
      score += CATEGORY_WEIGHT
      matched.push(answer)
    }
  }
  if (event.featured) score += FEATURED_BONUS
  return { score, matched }
}

export function getMatches(answers: string[]): MatchResult[] {
  if (!answers.length) return []
  const maxScore = answers.length * TAG_WEIGHT + FEATURED_BONUS
  return events
    .map((event) => {
      const { score, matched } = scoreEvent(event, answers)
      return { event, score, matched, percent: Math.min(100, Math.round((score / maxScore) * 100)) }
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
}
