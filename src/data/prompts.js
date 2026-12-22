// 100% Local Client-Side Combinatorial Idea Engine (Zero API calls, zero tokens)
// Evocative, slightly open-ended reel words synthesize into concrete, buildable
// website concepts ranging from genuinely useful real-world tools to glorious nonsense.

export const READY_REEL_WORDS = [
  { label: 'PULL', tag: 'READY', accent: '#8f1d18', isPlaceholder: true },
  { label: 'THE', tag: 'INSERT LUCK', accent: '#7d5214', isPlaceholder: true },
  { label: 'LEVER', tag: 'PULL DOWN', accent: '#8f1d18', isPlaceholder: true },
];

// REEL 1: Product Mechanism / Format (concise, evocative words on the physical drum)
export const REEL_1_MECHANICS = [
  {
    label: 'Ledger',
    tag: 'FORMAT',
    accent: '#1f4e78',
    noun: 'public ledger',
    ui: 'a searchable, timestamped registry with upvote verification',
    loop: 'people log dated entries with photo or receipt proof so patterns become impossible to hide',
    prefix: 'The Open',
    tone: 'useful',
  },
  {
    label: 'Bounty',
    tag: 'FORMAT',
    accent: '#9a5b13',
    noun: 'micro-bounty board',
    ui: 'a live pinboard of small tasks with photo-proof payouts',
    loop: 'anyone posts a tiny reward for fixing or verifying a real annoyance, and locals claim it on proof',
    prefix: 'Bounty:',
    tone: 'useful',
  },
  {
    label: 'Tribunal',
    tag: 'FORMAT',
    accent: '#7b241c',
    noun: 'internet tribunal',
    ui: 'a rapid-fire case docket with rotating stranger jurors and a gavel tally',
    loop: 'users submit two-sided disputes and a random jury of five strangers delivers a binding verdict',
    prefix: 'Court of',
    tone: 'silly',
  },
  {
    label: 'Swap',
    tag: 'FORMAT',
    accent: '#1e6b3a',
    noun: 'barter exchange',
    ui: 'a zero-cash neighborhood swap grid with instant claim timers',
    loop: 'people trade surplus stuff, favors, or skills directly with zero money changing hands',
    prefix: 'Swap:',
    tone: 'useful',
  },
  {
    label: 'Heatmap',
    tag: 'FORMAT',
    accent: '#b7410e',
    noun: 'live crowdsourced heatmap',
    ui: 'a real-time interactive map where intensity pulses from fresh user pings',
    loop: 'people drop one-tap reports in the wild so everyone can see hotspots before walking into them',
    prefix: 'Radar:',
    tone: 'useful',
  },
  {
    label: 'Match',
    tag: 'FORMAT',
    accent: '#a93226',
    noun: 'compatibility matcher',
    ui: 'a focused swipe-and-pair deck built around hyper-specific dealbreakers',
    loop: 'two sides answer three blunt questions and only get paired when their chaos actually aligns',
    prefix: 'Match:',
    tone: 'mixed',
  },
  {
    label: 'Panic Button',
    tag: 'FORMAT',
    accent: '#9e1c1c',
    noun: 'one-tap escape tool',
    ui: 'a giant single-button screen engineered to work one-handed under mild stress',
    loop: 'pressing one button instantly generates an exit strategy, script, or decoy rescue in seconds',
    prefix: 'Emergency',
    tone: 'mixed',
  },
  {
    label: 'Confessional',
    tag: 'FORMAT',
    accent: '#4a235a',
    noun: 'anonymous confessional',
    ui: 'a quiet, dimly lit submission box paired with a rolling wall of candid entries',
    loop: 'people drop confessions they would never put on social media, and readers vote "forgiven" or "unhinged"',
    prefix: 'Confess:',
    tone: 'silly',
  },
  {
    label: 'Co-op',
    tag: 'FORMAT',
    accent: '#196f3d',
    noun: 'group-buying co-op',
    ui: 'a threshold progress tracker that unlocks once enough neighbors join in',
    loop: 'strangers pool tiny contributions to split bulk costs, tools, or shared services nobody should buy alone',
    prefix: 'Co-op:',
    tone: 'useful',
  },
  {
    label: 'Escrow',
    tag: 'FORMAT',
    accent: '#2c3e50',
    noun: 'accountability escrow',
    ui: 'a commitment vault with countdown clocks and automatic consequence triggers',
    loop: 'you lock a promise with a real deadline and either submit proof on time or automatically forfeit the stakes',
    prefix: 'Stake:',
    tone: 'useful',
  },
  {
    label: 'Field Guide',
    tag: 'FORMAT',
    accent: '#5d4037',
    noun: 'crowdsourced field guide',
    ui: 'an illustrated taxonomy with sighting logs, rarity tiers, and survival tips',
    loop: 'contributors document hyper-specific real-world specimens and rate how to handle each encounter',
    prefix: 'Atlas of',
    tone: 'mixed',
  },
  {
    label: 'Audit',
    tag: 'FORMAT',
    accent: '#1b4f72',
    noun: 'transparency auditor',
    ui: 'a clean side-by-side breakdown calculator that exposes hidden costs and fine print',
    loop: 'users paste a link, bill, or policy and instantly see the real math stripped of marketing spin',
    prefix: 'Audit:',
    tone: 'useful',
  },
  {
    label: 'Hotline',
    tag: 'FORMAT',
    accent: '#881337',
    noun: 'micro-advice hotline',
    ui: 'a call-queue style prompt screen pairing one caller with one volunteer responder',
    loop: 'you drop a specific dilemma into the queue and get one sharp, human answer from someone who has been there',
    prefix: 'Hotline:',
    tone: 'mixed',
  },
  {
    label: 'Betting Pool',
    tag: 'FORMAT',
    accent: '#7d6608',
    noun: 'prediction market',
    ui: 'live shifting odds cards with a community leaderboard and brag receipts',
    loop: 'players wager fake points on hyper-mundane real-world outcomes before the clock runs out',
    prefix: 'Odds on',
    tone: 'silly',
  },
  {
    label: 'Dead Drop',
    tag: 'FORMAT',
    accent: '#262626',
    noun: 'location-locked dropbox',
    ui: 'a proximity-unlocked feed where notes only appear when you physically show up',
    loop: 'visitors leave hidden tips, warnings, or absurd lore tied to exact real-world coordinates',
    prefix: 'Drop:',
    tone: 'mixed',
  },
  {
    label: 'Scoreboard',
    tag: 'FORMAT',
    accent: '#a04000',
    noun: 'public scorecard',
    ui: 'a blunt A-to-F report card directory with trend arrows and recent incidents',
    loop: 'community ratings boil messy real-world reputations down to three ruthless metrics everyone actually cares about',
    prefix: 'Ranked:',
    tone: 'useful',
  },
  {
    label: 'Time Capsule',
    tag: 'FORMAT',
    accent: '#34495e',
    noun: 'delayed-release capsule',
    ui: 'a sealed vault interface that stays locked until a future date or trigger condition',
    loop: 'users seal predictions, complaints, or proof now and watch them unseal automatically months later',
    prefix: 'Capsule:',
    tone: 'mixed',
  },
  {
    label: 'Triage',
    tag: 'FORMAT',
    accent: '#145a32',
    noun: 'rapid triage wizard',
    ui: 'a ruthless 3-question decision tree that skips fluff and gives one clear next step',
    loop: 'overwhelmed users click three symptoms and get a calm, prioritized action checklist in under 15 seconds',
    prefix: 'Triage:',
    tone: 'useful',
  },
  {
    label: 'Auction',
    tag: 'FORMAT',
    accent: '#7e5109',
    noun: 'reverse auction',
    ui: 'a ticking price-drop ticker where competing offers race downward',
    loop: 'instead of sellers inflating prices, providers compete to offer the cleanest, fairest deal on the spot',
    prefix: 'Bid:',
    tone: 'useful',
  },
  {
    label: 'Alibi',
    tag: 'FORMAT',
    accent: '#5b2c6f',
    noun: 'excuse & cover generator',
    ui: 'a deadpan dossier builder with customizable plausibility sliders',
    loop: 'users dial in how polite or outrageous they want to be and get a tailored, airtight cover story',
    prefix: 'Alibi:',
    tone: 'silly',
  },
  {
    label: 'Shame Wall',
    tag: 'FORMAT',
    accent: '#922b21',
    noun: 'public hall of infamy',
    ui: 'a chronological wall of verified offenses with community "how dare they" meters',
    loop: 'users nominate egregious real-world transgressions with screenshots so offenders earn lasting notoriety',
    prefix: 'Hall of',
    tone: 'silly',
  },
  {
    label: 'Simulator',
    tag: 'FORMAT',
    accent: '#154360',
    noun: 'interactive sandbox simulator',
    ui: 'a tactile slider-driven dashboard showing immediate ripple effects',
    loop: 'you tweak realistic variables and watch a brutally honest simulation show what actually breaks first',
    prefix: 'Sim:',
    tone: 'useful',
  },
  {
    label: 'Dispatch',
    tag: 'FORMAT',
    accent: '#1d6f42',
    noun: 'neighborhood dispatch',
    ui: 'a clean ticker of active local alerts with "on it" claim buttons',
    loop: 'quick local SOS pings connect someone stuck in a bind with whoever is three minutes away',
    prefix: 'Dispatch:',
    tone: 'useful',
  },
  {
    label: 'Rumor Mill',
    tag: 'FORMAT',
    accent: '#6c2c2c',
    noun: 'unverified rumor tracker',
    ui: 'a conspiracy-board style feed with "confirmed", "cope", and "pure chaos" badges',
    loop: 'locals post whispered sightings and everyone crowdsources whether it is actually true',
    prefix: 'Whispers:',
    tone: 'silly',
  },
];

// REEL 2: Real-World Friction / Domain / Problem (mix of real societal issues, everyday pain & silliness)
export const REEL_2_DOMAINS = [
  {
    label: 'Rent',
    tag: 'REAL WORLD',
    short: 'housing & landlord abuse',
    problem: 'renters signing leases blind without knowing which buildings keep deposits or ignore broken heat',
    actors: 'tenants, future renters, and sketchy property managers',
    artifact: 'move-out receipts and repair timelines',
    tone: 'real',
  },
  {
    label: 'Food Waste',
    tag: 'REAL WORLD',
    short: 'edible surplus going to trash',
    problem: 'perfectly good groceries and bakery leftovers getting tossed every night while neighbors pay $18 for salad',
    actors: 'corner bakeries, home cooks, and hungry neighbors',
    artifact: 'same-night surplus alerts',
    tone: 'real',
  },
  {
    label: 'Junk Fees',
    tag: 'REAL WORLD',
    short: 'drip pricing & surprise charges',
    problem: 'tickets, rentals, and apps advertising $40 then ambushing you with $29 in "convenience" fees at checkout',
    actors: 'fed-up buyers comparing true all-in totals',
    artifact: 'side-by-side real checkout breakdowns',
    tone: 'real',
  },
  {
    label: 'Loneliness',
    tag: 'REAL WORLD',
    short: 'adult friend-making friction',
    problem: 'making actual friends as an adult feeling weirdly harder than applying for a mortgage',
    actors: 'normal people who just want a low-pressure coffee or walk',
    artifact: 'zero-awkwardness hang invitations',
    tone: 'real',
  },
  {
    label: 'Burnout',
    tag: 'REAL WORLD',
    short: 'chronic overwork & hustle rot',
    problem: 'people quietly running on fumes while pretending everything is fine on calendar invites',
    actors: 'exhausted workers, students, and recovering perfectionists',
    artifact: 'honest capacity checks and guilt-free recovery plans',
    tone: 'real',
  },
  {
    label: 'Transit',
    tag: 'REAL WORLD',
    short: 'broken commutes & ghost buses',
    problem: 'official transit apps promising a bus in 2 minutes while you stand in freezing rain for 24 minutes',
    actors: 'daily commuters and cyclists sharing ground truth',
    artifact: 'live "is it actually coming?" rider pings',
    tone: 'real',
  },
  {
    label: 'Sidewalks',
    tag: 'REAL WORLD',
    short: 'civic accessibility & street decay',
    problem: 'broken curb cuts, flooded crosswalks, and blocked bike lanes staying unreported for months',
    actors: 'pedestrians, wheelchair users, stroller parents, and local fixers',
    artifact: 'geotagged obstacle reports and cleared-path proofs',
    tone: 'real',
  },
  {
    label: 'Subscriptions',
    tag: 'REAL WORLD',
    short: 'vampire recurring charges',
    problem: 'paying $14/month for six forgotten services that require a phone call to cancel',
    actors: 'consumers hunting dark-pattern cancel flows',
    artifact: 'direct cancel links and renewal ambush warnings',
    tone: 'real',
  },
  {
    label: 'Healthcare',
    tag: 'REAL WORLD',
    short: 'opaque medical & dental bills',
    problem: 'nobody knowing if a basic clinic visit or prescription will cost $25 or $940 until the bill lands',
    actors: 'patients sharing real out-of-pocket prices and wait times',
    artifact: 'anonymized price benchmarks and billing-code decoders',
    tone: 'real',
  },
  {
    label: 'Privacy',
    tag: 'REAL WORLD',
    short: 'creepy tracking & 40-page TOS',
    problem: 'every toaster and parking app demanding your location, phone number, and soul in unreadable legal text',
    actors: 'everyday people tired of being quietly scraped',
    artifact: 'plain-English red-flag summaries',
    tone: 'real',
  },
  {
    label: 'Lost Pets',
    tag: 'REAL WORLD',
    short: 'neighborhood pet search chaos',
    problem: 'when a dog or cat slips out, sightings get scattered across five different apps and wet telephone poles',
    actors: 'worried owners, dog walkers, and sharp-eyed neighbors',
    artifact: 'time-stamped sighting pins and search-grid coverage',
    tone: 'real',
  },
  {
    label: 'Repair',
    tag: 'REAL WORLD',
    short: 'throwaway culture & broken gear',
    problem: 'people throwing away $200 appliances over a $4 broken switch because finding someone who can fix it is impossible',
    actors: 'tinkerers, hobbyist fixers, and owners of broken stuff',
    artifact: 'quick diagnosis threads and neighborhood tool borrows',
    tone: 'real',
  },
  {
    label: 'Roommates',
    tag: 'EVERYDAY',
    short: 'shared-house diplomacy',
    problem: 'passive-aggressive sticky notes about dishes, mystery fridge Tupperware, and thermostat warfare',
    actors: 'housemates trying not to snap before the lease ends',
    artifact: 'fair chore splits and impartial rulings',
    tone: 'everyday',
  },
  {
    label: 'Group Trips',
    tag: 'EVERYDAY',
    short: 'vacation planning paralysis',
    problem: 'a 7-person group chat taking four months to pick a weekend while one person secretly fronts $2,400',
    actors: 'friend groups trapped in endless polls and split bills',
    artifact: 'deadlined votes and ruthless cost splits',
    tone: 'everyday',
  },
  {
    label: 'Meetings',
    tag: 'EVERYDAY',
    short: 'pointless calendar bloat',
    problem: '12 salaried adults trapped on a 45-minute call that could have been a three-bullet Slack message',
    actors: 'remote teams silently calculating the dollar cost of every sync',
    artifact: 'live meeting cost tickers and polite bailout cues',
    tone: 'everyday',
  },
  {
    label: 'Parking',
    tag: 'EVERYDAY',
    short: 'cryptic street signs & ticket traps',
    problem: 'four stacked metal street-parking signs contradicting each other like a riddle written by a goblin',
    actors: 'drivers who just want a yes-or-no before getting towed',
    artifact: 'plain-English "can I park here right now?" verdicts',
    tone: 'everyday',
  },
  {
    label: 'Ghosting',
    tag: 'EVERYDAY',
    short: 'disappearing recruiters & dates',
    problem: 'completing a 4-hour take-home interview or three great dates only to be met with total radio silence',
    actors: 'job seekers and daters seeking closure or warning others',
    artifact: 'response-rate stats and dignified closure scripts',
    tone: 'everyday',
  },
  {
    label: 'Small Talk',
    tag: 'EVERYDAY',
    short: 'painfully awkward socializing',
    problem: 'running out of weather commentary 14 seconds into an elevator ride or networking mixer',
    actors: 'introverts and socially rusty humans',
    artifact: 'weirdly good conversation prompts and graceful exits',
    tone: 'everyday',
  },
  {
    label: 'Tipping',
    tag: 'EVERYDAY',
    short: 'iPad checkout screen guilt',
    problem: 'being flipped a swivel tablet asking for a 25% tip after you handed yourself a bottled water',
    actors: 'baffled customers trying to decode modern tip etiquette',
    artifact: 'honest tip-norm lookups and guilty-click confessions',
    tone: 'everyday',
  },
  {
    label: 'Leftovers',
    tag: 'EVERYDAY',
    short: 'mystery fridge ingredients',
    problem: 'staring at half a lemon, sad spinach, and two tortillas at 9pm before caving to $34 delivery',
    actors: 'tired home cooks negotiating with their own fridge',
    artifact: '10-minute desperation meal blueprints',
    tone: 'everyday',
  },
  {
    label: 'Sleep',
    tag: 'EVERYDAY',
    short: '2am doomscrolling & bad habits',
    problem: 'promising to be in bed by 10:30pm and somehow watching medieval blacksmithing videos at 1:48am',
    actors: 'night owls fighting their own thumbs',
    artifact: 'gentle wind-down dares and morning regret logs',
    tone: 'everyday',
  },
  {
    label: 'Noise',
    tag: 'EVERYDAY',
    short: 'leaf blowers & upstairs tap-dancing',
    problem: 'trying to focus while a neighbor discovers indoor furniture rearranging at 7:02am on Sunday',
    actors: 'quiet-seeking residents mapping peaceful corners and loud blocks',
    artifact: 'decibel snapshots and quiet-zone recommendations',
    tone: 'everyday',
  },
  {
    label: 'Local Ducks',
    tag: 'SILLY',
    short: 'chaotic park waterfowl',
    problem: 'neighborhood ducks running an unlicensed protection racket around every park bench with snacks',
    actors: 'park regulars, bread-crumb negotiators, and fearless mallards',
    artifact: 'duck territorial dossiers and aggression ratings',
    tone: 'absurd',
  },
  {
    label: 'Pigeons',
    tag: 'SILLY',
    short: 'urban roof diplomats',
    problem: 'city pigeons displaying zero fear of moving buses while judging everyone eating a bagel',
    actors: 'city walkers and self-appointed avian anthropologists',
    artifact: 'notorious pigeon mugshots and french-fry heist logs',
    tone: 'absurd',
  },
  {
    label: 'Raccoons',
    tag: 'SILLY',
    short: 'midnight trash-can engineers',
    problem: 'local raccoons defeating every "animal-proof" latch humans have invented since 1998',
    actors: 'suburban residents and admiring wildlife trackers',
    artifact: 'bin-security ratings and nighttime heist sightings',
    tone: 'absurd',
  },
  {
    label: 'Houseplants',
    tag: 'SILLY',
    short: 'dramatic indoor foliage',
    problem: 'a $45 fiddle-leaf fig dropping three leaves out of pure spite because you moved it four inches left',
    actors: 'stressed plant parents trying to keep ferns alive',
    artifact: 'dramatic plant horoscopes and emergency leaf triage',
    tone: 'absurd',
  },
  {
    label: 'Ghosts',
    tag: 'SILLY',
    short: 'suspiciously creaky old apartments',
    problem: 'not knowing if that 3am radiator bang is bad plumbing or a Victorian tenant unhappy with your decor',
    actors: 'skeptical renters and amateur paranormal inspectors',
    artifact: 'haunting-vs-plumbing diagnostics and spooky room reviews',
    tone: 'absurd',
  },
  {
    label: 'Procrastination',
    tag: 'EVERYDAY',
    short: 'elaborate task avoidance',
    problem: 'reorganizing your entire desktop icons for two hours instead of sending one 3-sentence email',
    actors: 'chronic delayers who only act under absurd pressure',
    artifact: 'micro-dares that trick your brain into starting',
    tone: 'everyday',
  },
];

// REEL 3: Opinionated Constraint / Curveball Twist (pushes the idea toward brilliant utility OR absurd comedy)
export const REEL_3_TWISTS = [
  {
    label: 'No Accounts',
    tag: 'TWIST',
    rule: 'zero logins, zero profiles, and zero onboarding walls — you land on the page and use it immediately',
    hook: 'frictionless anonymity makes people 10x more willing to contribute honest data on the spot',
    tone: 'sharp',
  },
  {
    label: 'Expires Midnight',
    tag: 'TWIST',
    rule: 'every single post, listing, and thread self-destructs at 12:00 AM local time',
    hook: 'a nightly reset keeps the whole site urgent, fresh, and free of 3-year-old zombie posts',
    tone: 'sharp',
  },
  {
    label: 'Hyper-Local',
    tag: 'TWIST',
    rule: 'locked strictly to a 10-minute walking radius around your neighborhood',
    hook: 'small geography kills spam and turns vague internet noise into things happening two blocks away',
    tone: 'sharp',
  },
  {
    label: 'With Receipts',
    tag: 'TWIST',
    rule: 'you literally cannot publish a claim without attaching a screenshot, photo, or timestamped proof',
    hook: 'requiring evidence instantly separates genuine signal from drive-by whining',
    tone: 'sharp',
  },
  {
    label: 'Under 60s',
    tag: 'TWIST',
    rule: 'the entire interaction is strictly capped at 60 seconds from opening the tab to getting an answer',
    hook: 'a hard countdown forces radical simplicity and makes the tool weirdly addictive to revisit',
    tone: 'sharp',
  },
  {
    label: 'Tiny Stakes',
    tag: 'TWIST',
    rule: 'participants put tiny micro-stakes ($1–$5 or a coffee voucher) on the line to back their word',
    hook: 'just enough skin in the game eliminates flakes without feeling intimidating',
    tone: 'sharp',
  },
  {
    label: 'Brutally Honest',
    tag: 'TWIST',
    rule: 'all polite corporate phrasing is banned — every label, rating, and verdict tells the unvarnished truth',
    hook: 'refreshing bluntness makes the copy genuinely funny while cutting straight to what matters',
    tone: 'chaotic',
  },
  {
    label: 'Peer-Reviewed',
    tag: 'TWIST',
    rule: 'nothing goes live until three random strangers sign off on it like an overly serious academic journal',
    hook: 'treating everyday chaos with formal peer-review citations creates hilarious high-signal results',
    tone: 'mixed',
  },
  {
    label: 'Petty',
    tag: 'TWIST',
    rule: 'engineered specifically for gloriously minor grievances nobody has time to take seriously elsewhere',
    hook: 'leaning unapologetically into low-stakes pettiness makes people laugh and share it immediately',
    tone: 'chaotic',
  },
  {
    label: 'Voice Only',
    tag: 'TWIST',
    rule: 'no typing allowed — every submission is a raw 15-second voice note with instant live transcript',
    hook: 'hearing real human tone (exhaustion, disbelief, giggles) gives the whole platform unmistakable soul',
    tone: 'mixed',
  },
  {
    label: 'Offline-First',
    tag: 'TWIST',
    rule: 'built to work with zero signal and syncs later, complete with a printable one-page paper fallback',
    hook: 'actually works in subways, basements, and parks where bloated modern web apps just spin forever',
    tone: 'sharp',
  },
  {
    label: 'No Algorithms',
    tag: 'TWIST',
    rule: 'strictly chronological or random shuffle — zero engagement-bait ranking or "For You" manipulation',
    hook: 'feels like the calm, weird, genuinely useful early internet again',
    tone: 'sharp',
  },
  {
    label: 'Night Owls',
    tag: 'TWIST',
    rule: 'the website only unlocks between 10:00 PM and 5:00 AM; during daytime it just shows a sleeping screen',
    hook: 'after-hours scarcity creates an instant cult community of insomniacs and late-shift workers',
    tone: 'chaotic',
  },
  {
    label: 'For Introverts',
    tag: 'TWIST',
    rule: 'designed so you never have to make a phone call, negotiate face-to-face, or suffer awkward small talk',
    hook: 'removes the #1 social friction that stops half the population from solving the problem',
    tone: 'sharp',
  },
  {
    label: 'Gamified',
    tag: 'TWIST',
    rule: 'tracks streaks, absurd achievement badges, and neighborhood leaderboards for every small win',
    hook: 'turns boring real-world chores or complaints into a surprisingly compelling arcade loop',
    tone: 'mixed',
  },
  {
    label: 'Passive-Aggressive',
    tag: 'TWIST',
    rule: 'automatically translates raw frustration into impeccably polite, devastatingly classy notes',
    hook: 'lets people vent safely while generating shareable, printable masterpieces',
    tone: 'chaotic',
  },
  {
    label: 'Analog Vibe',
    tag: 'TWIST',
    rule: 'styled like a tactile 1970s municipal stamp form, thermal receipt printer, or rotary dial card',
    hook: 'gives a digital utility the unmistakable delight of a physical museum artifact',
    tone: 'mixed',
  },
  {
    label: 'Crowdsourced',
    tag: 'TWIST',
    rule: 'every visitor must contribute one fresh data point or vote before unlocking the full database',
    hook: 'give-to-get reciprocity solves the cold-start problem from user #1',
    tone: 'sharp',
  },
  {
    label: 'For Broke People',
    tag: 'TWIST',
    rule: 'ruthlessly optimized for $0 budgets, free alternatives, and avoiding every subscription trap',
    hook: 'instantly useful to students, artists, and anyone tired of $19.99/mo SaaS creep',
    tone: 'sharp',
  },
  {
    label: 'Unhinged',
    tag: 'TWIST',
    rule: 'starts completely reasonable, then offers an optional "escalate chaos" slider for terrible advice',
    hook: 'walks the tightrope between a legitimately handy tool and a comedy toy people send to group chats',
    tone: 'chaotic',
  },
  {
    label: 'By Strangers',
    tag: 'TWIST',
    rule: 'pairs you anonymously with one random person online for a single shared 2-minute micro-mission',
    hook: 'tiny fleeting cooperation with a stranger feels way more human than scrolling a feed alone',
    tone: 'mixed',
  },
  {
    label: 'Publicly Shamed',
    tag: 'TWIST',
    rule: 'generates a clean, shareable "official citation" card whenever someone fails the standard',
    hook: 'turns accountability into a funny, viral graphic people actually want to screenshot',
    tone: 'chaotic',
  },
  {
    label: 'Minimalist',
    tag: 'TWIST',
    rule: 'strictly one screen, three controls max, zero clutter, and loads in under 50 kilobytes',
    hook: 'the anti-bloat antidote to over-engineered startups',
    tone: 'sharp',
  },
  {
    label: 'For Ducks',
    tag: 'TWIST',
    rule: 'somehow insists on translating every metric into bread-crumb equivalents and duck-approval ratings',
    hook: 'completely unnecessary waterfowl theming that makes even serious problems absurdly memorable',
    tone: 'chaotic',
  },
];

// Verdict classification so the player immediately feels the range from "legit startup" to "glorious slop"
export function classifyIdea(r1, r2, r3) {
  let utilityScore = 0;
  if (r1.tone === 'useful') utilityScore += 2;
  else if (r1.tone === 'mixed') utilityScore += 1;

  if (r2.tone === 'real') utilityScore += 2;
  else if (r2.tone === 'everyday') utilityScore += 1;
  else utilityScore -= 1;

  if (r3.tone === 'sharp') utilityScore += 2;
  else if (r3.tone === 'mixed') utilityScore += 1;
  else utilityScore -= 1;

  if (utilityScore >= 5) {
    return { label: 'ACTUALLY USEFUL', tier: 'useful' };
  }
  if (utilityScore >= 3) {
    return { label: 'ODDLY VIABLE', tier: 'viable' };
  }
  if (utilityScore >= 1) {
    return { label: 'CHAOTIC GOOD', tier: 'chaotic' };
  }
  return { label: 'CERTIFIED SLOP', tier: 'slop' };
}

export function pickRandomFrom(list, excludeLabels = new Set()) {
  const pool = list.filter((item) => !excludeLabels.has(item.label));
  const source = pool.length > 0 ? pool : list;
  return source[Math.floor(Math.random() * source.length)];
}

// Synthesize a coherent, specific, non-repetitive website concept locally (zero API calls)
export function synthesizeIdea(r1, r2, r3) {
  const verdict = classifyIdea(r1, r2, r3);
  const conceptName = `${r1.prefix} ${r2.label}`;

  // Deterministic template variation based on combined labels so phrasing stays fresh
  const hash =
    (r1.label.length * 7 + r2.label.length * 13 + r3.label.length * 17) % 3;

  let pitch = '';
  if (hash === 0) {
    pitch = `A ${r1.noun} tackling ${r2.short} — built for ${r2.actors} dealing with ${r2.problem}. Instead of bloated feeds, ${r1.loop}, with one hard twist: ${r3.rule}.`;
  } else if (hash === 1) {
    pitch = `Tackle ${r2.problem} with a ${r1.noun} built around ${r2.artifact}. Built as ${r1.ui}, ${r1.loop} — except ${r3.rule}.`;
  } else {
    pitch = `What if a ${r1.noun} fixed (or gloriously worsened) ${r2.short}? Built for ${r2.actors}: ${r1.loop}, powered by ${r2.artifact}, and bound by one rule — ${r3.rule}.`;
  }

  const hook = `Why it hits: ${capitalize(r3.hook)}.`;

  return {
    verdict,
    conceptName,
    comboLine: `${r1.label} — ${r2.label} — ${r3.label}`,
    pitch,
    hook,
  };
}

export function buildIdeaTitle(r1, r2, r3) {
  return `${r1.label} — ${r2.label} — ${r3.label}`;
}

export function buildAgentPrompt(r1, r2, r3) {
  const idea = synthesizeIdea(r1, r2, r3);
  return `Build an interactive, high-craft web app for "${idea.conceptName}" (${idea.comboLine}).

Verdict / Tone: ${idea.verdict.label}

Core Concept:
${idea.pitch}

Why it stands out:
${idea.hook}

Key Product Requirements:
- Core UI architecture: ${r1.ui}.
- Real-world focus: directly address ${r2.problem} using ${r2.artifact} for ${r2.actors}.
- Hard design constraint: ${r3.rule}.
- Seed with 6–8 realistic, witty sample entries so the main loop is immediately playable with zero setup.`;
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
