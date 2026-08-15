# ForgeLoop

## Overview

ForgeLoop is an independent discovery layer for technical events — hackathons, workshops, contests, and talks. It helps builders find the right room, register in seconds, and keep their upcoming and saved events in one place. Everything runs client-side with local persistence, so the experience is instant and works without an account.

## Problem

Students and builders struggle to discover and manage technical events across scattered sources — group chats, newsletters, and a dozen different event platforms. There is no single, opinionated place to find events worth showing up for and track the ones you have committed to.

## Solution

ForgeLoop brings the full loop into one focused interface:

- Discover a curated set of technical events
- Search across titles, descriptions, categories, locations, and tags
- Filter by category and by saved-only
- Save events for later
- Personalized, interest-based event matching
- Register with inline validation and duplicate protection
- Get a confirmation with a dynamic registration ID
- Track everything in a personal event hub ("My Loop")

## Features

- **Event discovery** with featured and full listings (name, date, category, description, location, format, availability, deadline).
- **Live search + filtering** — case-insensitive, whitespace-tolerant search combined with category filters and a saved-only toggle, with a dynamic "Showing X of Y events" count.
- **Registration flow** — accessible modal dialog with client-side validation for full name, email, college/institution, and event selection.
- **Duplicate protection** — the same email cannot register twice for the same event.
- **Sold-out & closed protection** — registration is blocked and clearly indicated when spots run out or the deadline passes.
- **Derived event status** — `Open`, `Closing soon`, `Sold out`, or `Closed`, computed from the current time and live availability.
- **Live registered state & availability** — event cards flip to "Registered" and remaining spots decrement immediately, and the state survives a refresh.
- **Registration deadline countdown** — targets the nearest upcoming deadline and rolls to the next one automatically, with a graceful state when all windows have closed.
- **Saved events** — persisted favorites with a dedicated empty state.
- **My Loop** — a personal hub with live Registered and Saved counts.
- **Dark / light theme** — persisted, with an intentionally designed light mode.
- **Accessibility & reduced motion** — semantic dialog, focus restoration, keyboard support, and `prefers-reduced-motion` handling.

## Custom Feature

**Personalized Event Matching.** Users select one to three interests (AI, Web, Cybersecurity, Cloud, Coding, Data, DevOps). A deterministic scoring algorithm ranks events by tag and category overlap, exposes a real match percentage, and shows exactly which interests matched — so the ranking is always explainable. This is interest-based matching; it does **not** use any AI model.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Framer Motion (animation)
- lucide-react (icons)
- Plain CSS with design tokens (in `app/globals.css`)
- Browser `localStorage` for persistence

## Architecture

- `lib/events.ts` — single source of truth for event data plus event utilities (availability, status, formatting, countdown, registration IDs).
- `lib/matcher.ts` — the canonical interest-matching algorithm (score + percent + matched interests).
- `lib/storage.ts` — safe `localStorage` helpers and centralized `STORAGE_KEYS`.
- `app/page.tsx` — the full UI and all interaction state (modal, form, filters, theme).

State is intentionally local and predictable: modal visibility, selected event, form state, and registration state are kept separate. Displayed availability is **derived** (`totalSpots − attendees − local registrations`) rather than mutating the static dataset.

## Persistence

Three keys are stored in `localStorage`:

- `forgeloop-theme` — the active theme
- `forgeloop-saved` — saved event IDs
- `forgeloop-registrations` — registrations (event, name, email, college, ID, timestamp)

Reads are defensive: missing keys, empty storage, malformed JSON, and unavailable storage all fall back gracefully without crashing.

## Responsive Design

Layouts are built mobile-first and verified across common widths (320px through 1920px): a collapsible mobile nav, horizontally scrollable filters, fluid event grids, and a modal that docks to the bottom on small screens.

## Accessibility

- Semantic HTML and heading hierarchy
- Labelled form fields with inline, `aria-describedby` error messaging
- Accessible dialog (`role="dialog"`, `aria-modal`, labelled title, Escape to close, focus restoration)
- Visible focus states and keyboard-usable controls
- `prefers-reduced-motion` respected for decorative animation

## Getting Started

```bash
pnpm install
pnpm dev
```

Then open the local URL printed in the terminal.

## Production Build

```bash
pnpm build
pnpm start
```

## Demo Flow

1. Land on the hero and read the deadline countdown.
2. Click "Find your next room" to reach Discover.
3. Search for `AI`, then filter by `Hackathon`.
4. Save an event with the heart.
5. Register for an event — submit once while invalid to see validation.
6. Submit a valid registration and view the confirmation with its dynamic ID.
7. Close the modal: the card now shows "Registered" and availability has dropped.
8. Open "My Loop" to see Registered and Saved counts.
9. Open the Event Matcher, pick AI / Web / Coding, and review the ranked matches with scores.
10. Toggle the theme and refresh — everything persists.

## Screenshots

<!-- Add final screenshots here: Hero, Discovery, Search + Filtering, Event Matcher, Registration form, Registration success, My Loop. -->
![alt text](<Screenshot 2026-08-15 175333.png>) ![alt text](<Screenshot 2026-08-15 175419.png>) ![alt text](<Screenshot 2026-08-15 175439.png>) ![alt text](<Screenshot 2026-08-15 175520.png>) ![alt text](<Screenshot 2026-08-15 180018.png>)![alt text](<Screenshot 2026-08-15 175710.png>) ![alt text](<Screenshot 2026-08-15 175725.png>) 
![alt text](<Screenshot 2026-08-15 175455.png>) ![alt text](<Screenshot 2026-08-15 180052.png>)

## VERCEL LINK
https://forgeloop-eight.vercel.app/

## AUTHOR
Anuj Gupta