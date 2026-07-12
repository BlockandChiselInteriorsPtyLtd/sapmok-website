# SAPMOK — Field Apparel · Website Design v1

*Built for the journey. Made for the wild.*

The complete website design for SAPMOK Field Apparel, built to the Brand Identity & Application
Guide (Edition No. 1), the Brand Moodboard (Vol. I), the Business Plan & Brand Strategy (Vol. I)
and Product Set No. 01 (Hamerkop). Static HTML/CSS designed for a direct port into the Shopify
ecosystem, with POS in the Trading Posts.

## The pages

| File | What it is |
|---|---|
| `index.html` | **Homepage** — dawn hero, four categories, founding heroes (numbered tickets), ethos, journal preview, Guides' Circle, give-back map, Dispatch signup, Trading Post |
| `shop.html` | **The Field Kit** — collection page with category filters (jackets, shirts, footwear, bags, accessories) and the Editions/Ledger band |
| `product-hamerkop.html` | **Product detail page** — the Hamerkop All-Weather Trail Jacket, using the approved PDP copy deck verbatim (story → price → specs → care → give-back) |
| `journal.html` | **The Long Way Round** — the field journal: dispatches with handwritten margin notes, black-and-white taped prints, and the hand-ticked sightings log |
| `about.html` | **The House** — the story, ethos, the three Circles, the give-back, made-in-South-Africa |
| `trading-post.html` | **Trading Post** — the 4×4 tent, the senses, the counter ritual, the pop-up circuit |
| `social-kit.html` | **Social kit** — pixel-exact templates: avatar coin, IG posts (2:1:1 rhythm), story, Facebook cover, TikTok cover, Google Business assets, caption bank |

Open any page directly in a browser — no build step. Fonts load from Google Fonts (Cinzel,
Barlow Condensed, Manrope, Caveat as the working stand-ins named in the identity guide).

## The system

- `assets/css/sapmok.css` — the design system: palette (Cuckoo Green / Bone / Ember / Brass /
  Ink / Sand at the 62·24·10·4 mix), type, ticket cards, journal components, photo-placeholder
  scenes. One ember per view, two marks per surface.
- `assets/js/sapmok.js` — the shared SVG mark sprite (crowned stint, spoor, civet print, scene
  silhouettes) + navigation behaviour. Becomes `snippets/sapmok-marks.liquid` on Shopify.
- `assets/social/` — exported PNG social templates, ready to post or hand to a designer.
- Every `.ph` block is a **photography placeholder**: its `shot` label is the brief for the real
  photograph (dawn/dusk, hands and tools, grain in, retouching out).

## The strategies

| Doc | Covers |
|---|---|
| `docs/shopify-integration.md` | Theme mapping, product metafields (stories + serial numbers), collections, navigation, POS setup for the Trading Posts, apps, launch order |
| `docs/newsletter-strategy.md` | The Dispatch — format, cadence, list growth to 10,000, flows, rules of the register |
| `docs/store-strategy.md` | Trading Post rollout (circuit → permanent → lodge corners), merchandising, the counter ritual on POS, metrics |
| `docs/social-strategy.md` | Channel roles (IG/FB/Google/TikTok/YouTube), the 2:1:1 grid rhythm, content engine, governance |

## House rules baked into every page

- Bone backgrounds, green navigation, **one ember button per view**.
- Products are stories with serial numbers: name, two-line story, hand number, give-back line.
- Journal voice everywhere: present tense, first light, real places. If it sounds like
  advertising, rewrite it.
- No discounting, ever — numbered runs and scarcity do the urgency work.
- Every journey leaves a trail.
