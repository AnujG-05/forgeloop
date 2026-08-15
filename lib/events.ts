export type EventCategory = 'Hackathon' | 'Workshop' | 'Contest' | 'Talk'
export type EventFormat = 'Online' | 'Offline' | 'Hybrid'
export type EventStatus = 'Open' | 'Closing soon' | 'Sold out' | 'Closed'

export type ForgeEvent = {
  id: string
  title: string
  category: EventCategory
  date: string
  time: string
  location: string
  format: EventFormat
  description: string
  attendees: number
  totalSpots: number
  registrationDeadline: string
  accent: string
  featured?: boolean
  tags: string[]
}

export const events: ForgeEvent[] = [
  { id: 'signal-sprint', title: 'Signal Sprint', category: 'Hackathon', date: '2026-09-12', time: '10:00 AM – 10:00 PM', location: 'Pier 48, San Francisco', format: 'Offline', description: 'A one-day build sprint for ambitious ideas in AI, climate, and culture.', attendees: 184, totalSpots: 240, registrationDeadline: '2026-09-05T23:59:00-07:00', accent: 'violet', featured: true, tags: ['AI', 'Web', 'Coding'] },
  { id: 'ship-it-live', title: 'Ship It Live', category: 'Contest', date: '2026-09-24', time: '6:30 PM – 9:00 PM', location: 'The Line Hotel, Austin', format: 'Hybrid', description: 'Watch six teams take the stage, share the messy middle, and launch.', attendees: 312, totalSpots: 400, registrationDeadline: '2026-09-20T23:59:00-05:00', accent: 'orange', featured: true, tags: ['Product', 'Coding', 'Web'] },
  { id: 'future-interfaces', title: 'Future Interfaces', category: 'Talk', date: '2026-10-03', time: '11:00 AM – 1:00 PM', location: 'Virtual room', format: 'Online', description: 'A sharp conversation on designing for agents, context, and the next web.', attendees: 628, totalSpots: 1000, registrationDeadline: '2026-09-30T23:59:00-04:00', accent: 'cyan', featured: true, tags: ['AI', 'Web', 'Design'] },
  { id: 'foundry-hours', title: 'Foundry Hours', category: 'Workshop', date: '2026-10-10', time: '9:30 AM – 4:00 PM', location: 'New Lab, Brooklyn', format: 'Offline', description: 'Hands-on prototyping with a room full of makers who move fast and think deeply.', attendees: 74, totalSpots: 96, registrationDeadline: '2026-10-06T23:59:00-04:00', accent: 'lime', tags: ['Web', 'Coding', 'DevOps'] },
  { id: 'open-source-after-dark', title: 'Open Source After Dark', category: 'Talk', date: '2026-10-17', time: '7:00 PM – 10:30 PM', location: 'The Ministry, London', format: 'Offline', description: 'An evening of maintainers, moonshots, and the code that keeps the internet open.', attendees: 207, totalSpots: 300, registrationDeadline: '2026-10-13T23:59:00+01:00', accent: 'pink', tags: ['Coding', 'DevOps', 'Community'] },
  { id: 'zero-to-one-lab', title: 'Zero to One Lab', category: 'Workshop', date: '2026-10-24', time: '1:00 PM – 5:00 PM', location: 'Virtual room', format: 'Online', description: 'Turn a loose signal into a testable product with practical founder-led exercises.', attendees: 119, totalSpots: 180, registrationDeadline: '2026-10-20T23:59:00-04:00', accent: 'yellow', tags: ['Web', 'Data', 'Coding'] },
  { id: 'civic-compute', title: 'Civic Compute', category: 'Hackathon', date: '2026-11-07', time: '9:00 AM – 9:00 PM', location: 'The Barbican, London', format: 'Hybrid', description: 'Build useful technology for the places and people that make cities work.', attendees: 156, totalSpots: 220, registrationDeadline: '2026-11-02T23:59:00+00:00', accent: 'blue', tags: ['Data', 'Cloud', 'AI'] },
  { id: 'the-new-stack', title: 'The New Stack', category: 'Talk', date: '2026-11-19', time: '5:30 PM – 8:30 PM', location: 'The Midway, San Francisco', format: 'Offline', description: 'A field guide to the tools, teams, and technical instincts shaping tomorrow.', attendees: 390, totalSpots: 500, registrationDeadline: '2026-11-15T23:59:00-08:00', accent: 'red', tags: ['Cloud', 'DevOps', 'Coding'] },
]

export const categories: Array<'All' | EventCategory> = ['All', 'Hackathon', 'Workshop', 'Contest', 'Talk']
export const interests = ['AI', 'Web', 'Cybersecurity', 'Cloud', 'Coding', 'Data', 'DevOps'] as const

const CLOSING_SOON_MS = 72 * 60 * 60 * 1000

/** Attendees including this session's local registrations, so availability updates live. */
export function getDisplayedAttendees(event: ForgeEvent, localRegistrations = 0) {
  return event.attendees + localRegistrations
}

export function getAvailableSpots(event: ForgeEvent, localRegistrations = 0) {
  return Math.max(0, event.totalSpots - getDisplayedAttendees(event, localRegistrations))
}

export function getDeadlineTime(event: ForgeEvent) {
  return new Date(event.registrationDeadline).getTime()
}

export function getEventStatus(event: ForgeEvent, now: number, localRegistrations = 0): EventStatus {
  if (getDeadlineTime(event) <= now) return 'Closed'
  if (getAvailableSpots(event, localRegistrations) <= 0) return 'Sold out'
  if (getDeadlineTime(event) - now <= CLOSING_SOON_MS) return 'Closing soon'
  return 'Open'
}

export function isRegisterable(status: EventStatus) {
  return status === 'Open' || status === 'Closing soon'
}

export function getNextDeadline(now = Date.now()): ForgeEvent | null {
  return (
    [...events]
      .filter((event) => getDeadlineTime(event) > now)
      .sort((a, b) => getDeadlineTime(a) - getDeadlineTime(b))[0] ?? null
  )
}

export function getFormatLabel(format: EventFormat) {
  return format === 'Offline' ? 'In person' : format
}

export function formatEventDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
}

export function formatEventDateLong(date: string) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
}

export function formatDeadline(date: string) {
  const datePart = date.slice(0, 10)
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${datePart}T12:00:00Z`))
}

/** Weekday / day-of-month / month for the event card date block, timezone-stable. */
export function getEventDateParts(date: string) {
  const d = new Date(`${date.slice(0, 10)}T12:00:00Z`)
  return {
    weekday: new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(d),
    day: new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'UTC' }).format(d),
    month: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(d),
  }
}

export function getCountdownParts(target: string, now: number) {
  const remaining = Math.max(0, new Date(target).getTime() - now)
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor(remaining / 3600000) % 24,
    minutes: Math.floor(remaining / 60000) % 60,
    seconds: Math.floor(remaining / 1000) % 60,
  }
}

export function makeRegistrationId() {
  return `FL26-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}
