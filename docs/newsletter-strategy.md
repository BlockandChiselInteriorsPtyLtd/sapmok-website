# The Dispatch — Newsletter Strategy

The email programme *is* the journal by post: **two letters a month — one story, one piece.**
No countdown timers, no shouting, no discount culture. The list is the brand's most valuable
asset (target: 10,000 subscribers before the founding capsule launches).

## 1 · The format

Green masthead (lockup + "DISPATCH No. —"), dawn photo strip, then journal voice.
Every dispatch has the same skeleton, so readers learn its rhythm:

1. **The stamp** — dispatch number, time, place: `Dispatch No. 12 · 05:14 · iMfolozi`
2. **The story** — one field story (a guide, a place, a species, a repair), 300–500 words,
   B&W photograph, one handwritten margin note
3. **The piece** — one product, ticket-style: name, two-line story, price, one ember button
   ("See the Hamerkop"). Never more than one product per letter.
4. **The trail** — footer: give-back line of the featured piece, next pop-up date, the spoor divider

## 2 · Cadence & calendar

| Week | Letter | Content |
|---|---|---|
| 1st of month | **The Story dispatch** | The monthly long-form (matches the journal's lead article) |
| 3rd week | **The Piece dispatch** | One hero or supporting piece, its naming story, field-test notes |
| Quarterly extra | **The Ledger** | Editions news, numbered-run status, give-back running total |
| Annually | **The Give-Back Report** | Rand raised, where it went, what it did — plus the printed journal offer |

Launch-period extras (kept rare so they stay meaningful): capsule waitlist opening, numbered-run
allocation day, first Trading Post announcement.

## 3 · List growth

- **Website:** one signup block per page (designed in this repo) — "Two letters a month. One story,
  one piece." Readers get **first call on every numbered run** — that is the whole incentive.
  No "10% off your first order" (we never discount).
- **POS / Trading Post:** email capture at the till ("shall we send the journal?"), the same list.
- **Guides' Circle:** each member's personal code page has a signup; their followers arrive warm.
- **Acquired brand's customers:** invited in as *founding readers* with a personal letter from the
  founder — the relaunch moment, not a migration notice (POPIA: confirm consent transfers; run a
  re-permission campaign if in doubt).
- **Lodge trade:** a QR card in every lodge-shop corner — "the journal, by post."

## 4 · Flows (automations)

| Flow | Trigger | Voice |
|---|---|---|
| **Welcome — "First light"** | Signup | 3 letters: (1) the ethos + the long way round, (2) the Guides' Circle and how testing works, (3) the founding heroes and how numbering works. No push to buy. |
| **Waitlist → allocation** | Numbered run opens | "Your number is waiting" — 48-hour window, then the number passes on. Honest scarcity, stated plainly. |
| **Post-purchase — "Its story starts now"** | Order fulfilled | Serial confirmation ("You carry No. 042"), care in journal voice, the give-back line, invitation to send a field photo for the journal. |
| **Repair nudge — "Re-wax season"** | 11 months after jacket delivery | Seasonal care ritual + free patch bar reminder. This flow *is* the retention programme. |
| **Back-in-field** | 8 months no purchase | One journal story, no product. The brand writes because it has something to say. |

## 5 · Rules of the register

- Present tense, first light, real places. If it sounds like advertising, rewrite it.
- One product, one ember button per letter. Photography follows brand law (dawn/dusk, grain, hands).
- Subject lines are journal lines, not offers: *"05:14, iMfolozi."* / *"The thorn tree won the
  argument."* / *"Your number is waiting."*
- Send from a person (`thejournal@sapmok.com`, signed by the founder or the month's guide).
- Measure: list growth, open rate (target >45% — small honest list beats a big cold one),
  waitlist-to-customer conversion, revenue per dispatch, unsubscribe <0.3%.

## 6 · Stack

Start on **Shopify Email** (cheap, native, POS-integrated). Move to **Klaviyo** when the flows
above need branching (it imports Shopify metafields, so the serial number and give-back line can
merge into templates automatically). The email masthead/footer are already designed in this repo's
design system — port as a reusable template.
