# SAPMOK × Shopify — Integration Plan

How this design becomes a live Shopify store with POS in the Trading Posts. The HTML pages in this
repo are the approved design; every section is annotated with an HTML comment naming the Shopify
section it maps to.

## 1 · Platform setup

| Decision | Recommendation | Why |
|---|---|---|
| Plan | **Shopify (standard)** to launch; move to Advanced when lodge wholesale needs better reporting | POS Lite is included for markets/pop-ups; upgrade only the Trading Post location to **POS Pro** when the first permanent post opens |
| Theme base | **Dawn** (free, Online Store 2.0) restyled with this design system | Fastest honest path; all sections used here exist in Dawn or are small custom sections |
| Currency / market | ZAR primary; enable Shopify Markets for UK/EU/US DTC shipping later | International demand is served DTC-first per the business plan |
| Domain | `sapmok.com` + `sapmok.co.za` redirect | Confirm both transfer in the acquisition |

## 2 · Design → theme mapping

Copy `assets/css/sapmok.css` into the theme as `assets/sapmok.css`; the SVG sprite in
`assets/js/sapmok.js` becomes `snippets/sapmok-marks.liquid`, rendered once in `theme.liquid`.

| Repo page | Shopify template | Sections (in order) |
|---|---|---|
| `index.html` | `templates/index.json` | announcement-bar → header → image-banner (hero) → collection-list (4 categories) → featured-collection (founding heroes) → multicolumn on green (ethos) → blog-posts (journal) → image-with-text (Guides' Circle) → custom `give-back-map` → newsletter → image-with-text (Trading Post) → footer |
| `shop.html` | `templates/collection.json` | main-collection-banner → facet filters (category tags) → main-collection-product-grid (ticket cards) → rich-text (Editions/Ledger) |
| `product-hamerkop.html` | `templates/product.json` | main-product → custom `marks-on-this-piece` → custom `journal-cross-sell` → related-products |
| `journal.html` | `templates/blog.json` + `templates/article.json` | Blog handle: `the-long-way-round`. The dispatch layout (stamp, margin note, B&W prints, sightings log) becomes the article template |
| `about.html` | `templates/page.about.json` | image-banner → rich-text → multicolumn (circles) → give-back-map → image-with-text → newsletter |
| `trading-post.html` | `templates/page.trading-post.json` | rich-text on green → multicolumn (senses) → image-with-text (ritual) → custom `circuit-list` → newsletter |

## 3 · Product data model

Products are stories with serial numbers — model them so the ticket writes itself:

**Metafields (namespace `sapmok`):**
- `sapmok.story` (multi-line) — the two-line swing-ticket story, shown under the title everywhere
- `sapmok.name_well` (single line) — Places Walked / Species Tracked / Words of the Craft / People Honoured
- `sapmok.giveback_cause` + `sapmok.giveback_line` — e.g. "rivers & wetlands of the Greater Kruger"
- `sapmok.run_size` (integer) and `sapmok.hand_numbered` (boolean) — "first run of 300"
- `sapmok.care_journal` (multi-line) — care copy in journal voice
- `sapmok.spec_table` (JSON) — the verbatim specifications
- `sapmok.edition` (boolean) + `sapmok.edition_honours` — for the Ledger

**Serial numbers:** don't fight inventory with 300 variants. Sell the product normally; assign the
serial at fulfilment/at the till and record it with a line-item property + order metafield
(`sapmok.serial_no`). A simple Flow automation (or the warehouse app) increments the counter per
product. The Ledger page reads these for Editions.

**Collections:** `field-kit` (all), `jackets-shells`, `shirts`, `footwear`, `bags`,
`accessories-headwear`, `editions`, plus automated `new-in-the-kit`.

**Navigation (keep it this shallow):** Field Kit · Journal · [lockup] · The House · Trading Post.
Utility: Search, Account, Kit (cart). That is the whole top level — easy to navigate is a feature.

## 4 · Shopify POS in the Trading Posts

- **Locations:** one per permanent Trading Post + one "Pop-up Circuit" location whose inventory is
  the travelling kit. Transfers move stock from the warehouse to the circuit before each fair.
- **POS Lite** (free, included) covers the pop-up circuit phase — iPad + Tap to Pay/Yoco-class card
  reader. Upgrade the first permanent post to **POS Pro** for staff roles, smart inventory counts,
  and in-store analytics.
- **The counter ritual on POS:** custom tiles for (1) *Stamp initials* — free service line,
  (2) *Fit a patch* — free repair line item (tracked, so the repair programme has numbers),
  (3) *Record serial* — prompts the line-item property so a jacket bought in the tent carries its
  number in the same ledger as the website.
- **One customer, one ledger:** POS and online share customer profiles; the Dispatch signup at the
  till is the same list as the website form (email capture on the POS receipt screen).
- **Receipts** print in the brand voice: lockup at top, "carried by ______" line, the give-back
  line for the hero purchased.
- **Buy in field, ship home:** enable POS "ship to customer" so travellers don't carry — key for
  lodge-concession sales to international guests.

## 5 · Apps (few, honest)

| Job | App |
|---|---|
| Email/dispatch | Shopify Email to start; Klaviyo when flows outgrow it (see newsletter strategy) |
| Reviews as field reports | Judge.me, restyled — review request asks "where did it go with you?" |
| Waitlist / numbered-run reservations | Back in Stock, or native "notify me" on Dawn |
| Serial/Flow automation | Shopify Flow (free) |
| Donations reporting | Track give-back as a ledger, not an app — a fixed % of revenue journaled monthly; publish annually on the Give-Back page |

## 6 · Launch order (mirrors the business plan)

1. **Pre-launch:** password page in brand dress + journal live (blog is public even while store is
   locked via a landing page), Dispatch list building toward 10,000.
2. **Founding capsule:** iMfolozi (numbered run) + Spoor Veldskoen + Guide's Satchel; numbers 1–25
   reserved for the Guides' Circle (draft orders).
3. **Channels:** DTC core → pop-up circuit on POS → lodge wholesale (B2B price list at ~50% of
   retail; use draft orders or Shopify B2B on Advanced later).
4. **Never discount.** No discount-code culture; scarcity and numbered runs do the urgency work.
   The only codes that exist are Guides' Circle personal codes (commission via a simple affiliate
   app), which give their guests a fixed courtesy — framed as an introduction, not a sale.
