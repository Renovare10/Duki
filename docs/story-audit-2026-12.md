# English story audit and refresh — Dec 2026

Requested by Chad (Dec 1 2026, 9:11 PM ET): the English stories felt too literary; he wanted real stories with
vibrancy across everyday life, no drop in story count, and some new Chinese stories. Branch `content/story-refresh-TEST`.

## Scope
- **Audited:** every original graded English story — the starter set (`en-stories.ts`, 20) and the Beginner,
  Elementary, Intermediate, Advanced and Native shelves (95): **115** stories, L1–L10.
- **Also reviewed, kept unchanged:** the 18 Book chapters (`en-books.ts`: original serial novels with plot and
  dialogue), the 20 Classics (public-domain retellings and poems: literary by design) and the 30 Wikipedia
  adaptations (non-fiction shelf). They are their own shelves, not graded stories.
- **Method:** read every opening and structure (dialogue share, plot, named characters); essays, how-to guides,
  science/history explainers and dialogue-free literary pieces were flagged. Ids are permanent (progress keys), so every
  weak story was **rewritten in place** (same id, level, createdAt and position; new title/blurb/topics/body). Nothing was
  removed. Rewritten stories reuse the old theme where possible (repair cafe, hotel room, menu, map, bread, river...).

## Counts
| | Before | After |
|---|---|---|
| English graded stories | 115 | 125 |
| per level L1–L10 | 12 / 12 / 12 / 12 / 12 / 12 / 12 / 12 / 10 / 9 | 13 / 13 / 13 / 13 / 13 / 13 / 13 / 13 / 11 / 10 |
| Books / Classics / Wikipedia (unchanged) | 18 / 20 / 30 | 18 / 20 / 30 |
| English shelf total (EN_SAMPLES) | 183 | 193 |
| Chinese library pack texts (target level L1–L9) | 402 (32 / 34 / 64 / 60 / 68 / 59 / 49 / 30 / 6) | 410 (32 / 34 / 65 / 62 / 69 / 62 / 50 / 30 / 6) |
| Chinese built-in catalog (all kinds) | 880 | 888 |

**Tally:** kept 84, rewritten 31 (replaced in place: ids kept), added 10. One new story per level, so the
per-level shape is unchanged (+1 everywhere).

## Audio
Duki has no per-story audio files: the reader's voice button uses the browser's speech synthesis
(`src/components/VoicePlayer.tsx`). No audio was generated or faked; every story, old and new, has no recorded audio (none expected).

## Audit table
| id | title | level | verdict | reason |
|---|---|---|---|---|
| `en-l1-a-light-next-door` | A Light Next Door | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-a-seat-for-two` | A Seat for Two | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-dads-egg` | Dad's Egg | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-five-minutes` | Five Minutes | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-grandmas-new-phone` | Grandma's New Phone | L1 | add | New: fills a topic gap |
| `en-l1-my-dog-max` | My Dog Max | L1 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l1-not-that-ball` | Not That Ball | L1 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l1-the-blue-sock` | The Blue Sock | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-the-open-box` | The Open Box | L1 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l1-the-paper-fish` | The Paper Fish | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-the-red-cup` | The Red Cup | L1 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l1-the-small-bag` | The Small Bag | L1 | keep | Real plot, named characters and dialogue |
| `en-l1-the-wet-chair` | The Wet Chair | L1 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l2-a-photo-for-grandpa` | A Photo for Grandpa | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-not-my-cat` | Not My Cat | L2 | add | New: fills a topic gap |
| `en-l2-shoes-for-the-play` | Shoes for the Play | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-snow-on-the-phone` | Snow on the Phone | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-soup-for-grandma` | Soup for Grandma | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-the-bus-is-late` | The Bus Is Late | L2 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l2-the-first-pay` | The First Payday | L2 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l2-the-last-ten-minutes` | The Last Ten Minutes | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-the-library-bookmark` | The Library Bookmark | L2 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l2-the-new-key` | The New Key | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-the-quiet-table` | The Quiet Table | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-the-shirt-with-a-name` | The Shirt with a Name | L2 | keep | Real plot, named characters and dialogue |
| `en-l2-three-soft-tomatoes` | Three Soft Tomatoes | L2 | keep | Real plot, named characters and dialogue |
| `en-l3-a-new-neighbor` | A New Neighbor | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-a-slower-saturday` | A Slower Saturday | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-a-table-for-six` | A Table for Six | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-beans-on-the-balcony` | Beans on the Balcony | L3 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l3-lunch-on-the-roof` | Lunch on the Roof | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-the-afternoon-shadow` | The Afternoon Shadow | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-the-dog-behind-the-door` | The Dog Behind the Door | L3 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l3-the-last-peaches` | The Last Peaches | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-the-photo-in-the-book` | The Photo in the Book | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-the-picture-map` | The Picture Map | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-the-station-piano` | The Station Piano | L3 | keep | Real plot, named characters and dialogue |
| `en-l3-the-video-interview` | The Video Interview | L3 | add | New: fills a topic gap |
| `en-l3-the-wrong-train` | The Wrong Train | L3 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l4-a-recipe-with-sound` | A Recipe with Sound | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-below-the-clouds` | Below the Clouds | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-captain-on-the-bench` | Captain on the Bench | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-coffee-at-four` | Coffee at Four | L4 | add | New: fills a topic gap |
| `en-l4-learning-to-swim` | Learning to Swim at Forty | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-one-last-film` | One Last Film | L4 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l4-someone-at-the-door` | Someone at the Door | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-the-bench-at-stop-six` | The Bench at Stop Six | L4 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l4-the-bird-we-could-not-name` | The Bird We Could Not Name | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-the-broken-zip` | The Broken Zip | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-the-lost-wallet` | The Lost Wallet | L4 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l4-the-night-receptionist` | The Night Receptionist | L4 | keep | Real plot, named characters and dialogue |
| `en-l4-the-warmer-room` | The Warmer Room | L4 | keep | Real plot, named characters and dialogue |
| `en-l5-a-room-above-the-kitchen` | A Room Above the Kitchen → **Room Twelve** | L5 | rewrite | Complaint letter, no plot → hotel story with dialogue |
| `en-l5-before-you-take-my-room` | Before You Take My Room | L5 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l5-recording-a-family-interview` | Recording a Family Interview → **Grandpa the Rock Star** | L5 | rewrite | How-to guide → school-project story with a reveal |
| `en-l5-six-minutes-at-the-piano` | Six Minutes at the Piano | L5 | keep | Real plot, named characters and dialogue |
| `en-l5-the-city-under-the-map` | The City Under the Map → **Two Percent Battery** | L5 | rewrite | Essay about maps → travel story (dead phone, asking locals) |
| `en-l5-the-coat-in-the-window` | The Coat in the Window | L5 | keep | Real plot, named characters and dialogue |
| `en-l5-the-garden-plot` | The Garden Plot | L5 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l5-the-last-runner` | The Last Runner | L5 | keep | Real plot, named characters and dialogue |
| `en-l5-the-night-shift` | The Night Shift | L5 | keep | Real plot, named characters and dialogue |
| `en-l5-the-recipe-with-no-numbers` | The Recipe with No Numbers | L5 | keep | Real plot, named characters and dialogue |
| `en-l5-the-turkey-plan` | The Turkey Plan | L5 | add | New: fills a topic gap |
| `en-l5-the-wrong-dragon` | The Wrong Dragon | L5 | keep | Real plot, named characters and dialogue |
| `en-l5-your-first-repair-cafe` | Your First Repair Cafe → **The Toaster That Would Not Die** | L5 | rewrite | How-to guide, not a story → repair-cafe comedy with a twist |
| `en-l6-a-fair-test-for-paper-towels` | A Fair Test for Paper Towels → **The Paper Towel War** | L6 | rewrite | Science explainer → flatmates/money conflict with a twist |
| `en-l6-a-meeting-with-an-ending` | A Meeting with an Ending | L6 | rewrite | Advice article → neighbours' meeting comedy |
| `en-l6-after-my-last-night-shift` | After My Last Night Shift | L6 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l6-the-away-supporter` | The Away Supporter | L6 | keep | Real plot, named characters and dialogue |
| `en-l6-the-brave-patient` | The Brave Patient | L6 | add | New: fills a topic gap |
| `en-l6-the-bridge-on-page-nine` | The Bridge on Page Nine | L6 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l6-the-interview` | The Interview | L6 | keep | Real plot, named characters and dialogue |
| `en-l6-the-joke-that-needed-a-note` | The Joke That Needed a Note | L6 | rewrite | Essay on translating puns → workplace humour story |
| `en-l6-the-last-bookshop` | The Last Bookshop on Mill Street | L6 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l6-the-letters-in-the-biscuit-tin` | The Letters in the Biscuit Tin | L6 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l6-the-woman-outside-the-frame` | The Woman Outside the Frame | L6 | keep | Real plot, named characters and dialogue |
| `en-l6-what-the-free-chair-cost` | What the Free Chair Cost | L6 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l6-why-the-street-stays-warm` | Why the Street Stays Warm → **The Hottest Day of the Year** | L6 | rewrite | Science explainer → heat-wave neighbour story (health) |
| `en-l7-a-loaf-full-of-holes` | A Loaf Full of Holes | L7 | rewrite | Bread-science explainer → burnout, sourdough and an office bake-off |
| `en-l7-five-a-side` | Five-a-Side | L7 | add | New: fills a topic gap |
| `en-l7-the-box-that-changed-the-port` | The Box That Changed the Port → **The Wrong Box** | L7 | rewrite | History explainer → misdelivered wedding dress adventure |
| `en-l7-the-midnight-gardener` | The Midnight Gardener | L7 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l7-the-name-below-the-photograph` | The Name Below the Photograph | L7 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l7-the-plant-by-the-window` | The Plant by the Window | L7 | rewrite | Method explainer → office comedy (the plastic plant) |
| `en-l7-the-second-violin` | The Second Violin | L7 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l7-the-silent-request` | The Silent Request | L7 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l7-the-translator` | The Translator | L7 | keep | Real plot, named characters and dialogue |
| `en-l7-the-wrong-end-of-the-route` | The Wrong End of the Route | L7 | keep | Real plot, named characters and dialogue |
| `en-l7-weather-station` | The Weather Station | L7 | keep | Real plot, named characters and dialogue |
| `en-l7-what-a-menu-translates` | What a Menu Translates → **What the Menu Didn't Say** | L7 | rewrite | Essay on menus → dating story at a Sichuan restaurant |
| `en-l7-why-the-street-stays-hot` | Why the Street Stays Hot → **Food Truck Summer** | L7 | rewrite | Explainer (near-duplicate of L6 one) → rival food trucks |
| `en-l8-snow-day` | Snow Day | L8 | add | New: fills a topic gap |
| `en-l8-the-algorithm` | The Algorithm | L8 | rewrite | No dialogue, abstract → same plot with scenes and dialogue |
| `en-l8-the-apology` | The Apology | L8 | rewrite | No dialogue, abstract → same premise told through a phone call |
| `en-l8-the-auction-lot` | The Auction Lot | L8 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l8-the-darkness-between-the-stars` | The Darkness Between the Stars → **Lights Out** | L8 | rewrite | Astronomy explainer → camping trip, friendship repaired |
| `en-l8-the-last-climb` | The Last Climb | L8 | keep | Real plot, named characters and dialogue |
| `en-l8-the-missing-signature` | The Missing Signature | L8 | rewrite | Dense archive literary piece (4th archive/photo story) → deposit dispute |
| `en-l8-the-price-of-a-free-ticket` | The Price of a Free Ticket | L8 | rewrite | Policy essay → concert-ticket money comedy |
| `en-l8-the-sentence-between-them` | The Sentence Between Them | L8 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l8-the-storm-in-scene-three` | The Storm in Scene Three | L8 | keep | Clear plot and turn; light dialogue, fine at this level |
| `en-l8-the-useful-distortions-of-a-map` | The Useful Distortions of a Map → **The Shortcut** | L8 | rewrite | Essay → family road trip, paper map vs app |
| `en-l8-when-noon-became-an-agreement` | When Noon Became an Agreement → **Twelve O'Clock Sharp** | L8 | rewrite | History essay → remote work across time zones |
| `en-l8-why-a-river-bends` | Why a River Bends → **The Flood on Mill Lane** | L8 | rewrite | Geography explainer → flood ends a parking feud |
| `en-l9-a-garden-without-an-audience` | A Garden Without an Audience → **Ten Thousand Steps** | L9 | rewrite | Personal essay, no plot → fitness-watch cheating comedy (health) |
| `en-l9-against-the-perfect-recipe` | Against the Perfect Recipe → **The Recipe Video** | L9 | rewrite | Essay → cooking channel goes viral (cat steals the fish) |
| `en-l9-in-praise-of-the-spare-room` | In Praise of the Spare Room → **The Spare Room** | L9 | rewrite | Opinion essay → family comedy about a spare room |
| `en-l9-leila-goes-on` | Leila Goes On | L9 | keep | Real plot, named characters and dialogue |
| `en-l9-the-away-supporters` | The Away Supporters | L9 | keep | Real plot, named characters and dialogue |
| `en-l9-the-cartographer` | The Cartographer's Error → **The Wedding Speech** | L9 | rewrite | Literary historical essay, no characters → best man loses his speech |
| `en-l9-the-estimate` | The Estimate | L9 | keep | Real plot, named characters and dialogue |
| `en-l9-the-last-slide` | The Last Slide | L9 | keep | Real plot, named characters and dialogue |
| `en-l9-the-quiet-carriage` | The Quiet Carriage | L9 | keep | Real plot, named characters and dialogue |
| `en-l9-the-side-hustle` | The Side Hustle | L9 | add | New: fills a topic gap |
| `en-l9-the-understudy` | The Understudy | L9 | rewrite | No dialogue, very literary → same plot, vivid and scene-based |
| `en-l10-a-small-correction` | A Small Correction | L10 | keep | Real plot, named characters and dialogue |
| `en-l10-in-the-interests-of-clarity` | In the Interests of Clarity | L10 | keep | Story with a clear turn (letter/narration form); kept for variety |
| `en-l10-on-boredom` | In Defense of Boredom → **The Phone-Free Weekend** | L10 | rewrite | Essay → phone-free family weekend bet |
| `en-l10-the-group-chat` | The Group Chat | L10 | add | New: fills a topic gap |
| `en-l10-the-inheritance` | The Inheritance | L10 | rewrite | No dialogue, very literary → same premise with dialogue and a payoff |
| `en-l10-the-minutes` | The Minutes | L10 | keep | Real plot, named characters and dialogue |
| `en-l10-the-price-of-an-empty-chair` | The Price of an Empty Chair → **The Job Offer** | L10 | rewrite | Opinion essay → job offer vs caring for a father |
| `en-l10-the-right-to-be-unremarkable` | The Right to Be Unremarkable → **The Smart Fridge** | L10 | rewrite | Opinion essay → smart fridge vs stubborn father (tech, health) |
| `en-l10-the-viewing` | The Viewing | L10 | keep | Real plot, named characters and dialogue |
| `en-l10-what-the-translation-leaves-open` | What the Translation Leaves Open → **Meet the Parents** | L10 | rewrite | Essay → meeting the parents across two languages |

## Topic coverage (graded English stories; a story has up to 3 topics)
| topic | before | after |
|---|---|---|
| family | 35 | 47 |
| humor | 18 | 45 |
| feelings | 26 | 37 |
| daily-life | 35 | 32 |
| work | 25 | 31 |
| food | 14 | 17 |
| arts | 16 | 17 |
| nature | 17 | 16 |
| science | 18 | 15 |
| travel | 15 | 13 |
| literature | 16 | 13 |
| shopping | 8 | 13 |
| sports | 9 | 10 |
| health | 4 | 8 |
| culture | 15 | 8 |
| adventure | 5 | 7 |
| weather | 6 | 7 |
| school | 6 | 6 |
| letters | 7 | 5 |
| history | 9 | 4 |
| news | 4 | 4 |
| how-to | 4 | 0 |

Gaps filled: dating (Coffee at Four, What the Menu Didn't Say), pets (Not My Cat, Ten Thousand Steps), job interviews
(The Video Interview), apps and phones (Grandma's New Phone, Two Percent Battery, Twelve O'Clock Sharp, The Smart Fridge,
The Group Chat), health (The Brave Patient, The Hottest Day of the Year, Ten Thousand Steps), money (The Paper Towel War,
The Price of a Free Ticket, The Missing Signature, The Side Hustle), holidays (The Turkey Plan, The Group Chat), weather
(Snow Day, The Flood on Mill Lane), sports (Five-a-Side). Still thin: school (6) — a good target for the next round.

## New Chinese stories (pack `src/data/library/p16.ts`)
Same format as p01–p15 (Simplified body, no inline pinyin or translations: the app glosses every word with pinyin and
English from `public/glossary.json`). Levels set to the app's measured level (`scripts/build-text-meta.mjs`).
| id | title | measured level | topics |
|---|---|---|---|
| lib-p16-01-phone | 手机没电了 | L3 | daily life, humor, tech |
| lib-p16-02-hotpot-date | 第一次约会 | L6 | dating, food, humor |
| lib-p16-03-new-cat | 新来的猫 | L4 | pets, family |
| lib-p16-04-interview-lift | 电梯里的面试 | L6 | job interview, apps |
| lib-p16-05-grandpa-doctor | 爷爷去医院 | L4 | health, family |
| lib-p16-06-used-fridge | 二手冰箱 | L7 | shopping, neighbours |
| lib-p16-07-new-year-fish | 年夜饭 | L5 | Spring Festival, food |
| lib-p16-08-basketball | 最后一分钟 | L6 | sports, work, honesty |

## Files touched
`src/data/en-stories.ts`, `src/data/en-level-{beginner,elementary,intermediate,advanced,native}.ts`,
`src/data/library/p16.ts` (new) and `index.ts`, regenerated `src/data/en-glosses.generated.ts`,
`src/data/text-meta.ts` and `public/works/en-bible-web/glosses.json` (gloss builder output), new character names and
gloss overrides in `scripts/build-en-glosses.mjs`, shelf counts in `src/lib/english-library.test.ts`.
