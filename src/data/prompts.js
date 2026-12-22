// Curated prompt banks for SLOP MACHINE
// Reel 1: Platform / Archetype
// Reel 2: Connector / Twist
// Reel 3: Niche Audience / Subject

export const REEL_1_PLATFORMS = [
  {
    label: 'Tinder',
    tag: 'DATING',
    accent: '#b92b27',
    pitch: 'Swipe right to match with {audience}',
    feature: 'verified profiles, super-likes, and chaotic first-date icebreakers',
  },
  {
    label: 'Uber',
    tag: 'MOBILITY',
    accent: '#1e242b',
    pitch: 'On-demand transit dispatched for {audience}',
    feature: 'live GPS tracking, 5-star ratings, and ruthless surge pricing',
  },
  {
    label: 'LinkedIn',
    tag: 'CAREERS',
    accent: '#1b4f72',
    pitch: 'Professional networking & thought leadership for {audience}',
    feature: 'unsolicited endorsements and "thrilled to announce" status updates',
  },
  {
    label: 'Airbnb',
    tag: 'HOSPITALITY',
    accent: '#a93226',
    pitch: 'Curated weekend getaways hosted by {audience}',
    feature: 'suspiciously high cleaning fees and handwritten house-rule binders',
  },
  {
    label: 'Netflix',
    tag: 'STREAMING',
    accent: '#922b21',
    pitch: 'Binge-worthy prestige originals starring {audience}',
    feature: '"Are you still watching?" judgment and abrupt Season 2 cancellations',
  },
  {
    label: 'Duolingo',
    tag: 'EDTECH',
    accent: '#1e6b3a',
    pitch: 'Passive-aggressive daily language lessons for {audience}',
    feature: 'guilt-trip push notifications and fragile 400-day streaks',
  },
  {
    label: 'Spotify',
    tag: 'AUDIO',
    accent: '#196f3d',
    pitch: 'Algorithmic playlists and Wrapped recaps for {audience}',
    feature: 'unhinged micro-genre mixes and hyper-specific mood radios',
  },
  {
    label: 'Strava',
    tag: 'FITNESS',
    accent: '#b7410e',
    pitch: 'Competitive GPS route tracking and kudos for {audience}',
    feature: 'local legend leaderboards and unnecessarily intense pace charts',
  },
  {
    label: 'Yelp',
    tag: 'REVIEWS',
    accent: '#9e2a2b',
    pitch: 'Brutally honest 1-star local reviews written by {audience}',
    feature: 'blurry ambient-light photos and defensive owner replies',
  },
  {
    label: 'Substack',
    tag: 'MEDIA',
    accent: '#ba4a00',
    pitch: 'Long-form essays and paid newsletters by {audience}',
    feature: 'weekly hot takes and paywalled Sunday ramblings',
  },
  {
    label: 'GitHub',
    tag: 'DEVTOOLS',
    accent: '#2c3e50',
    pitch: 'Open-source pull requests and issue trackers for {audience}',
    feature: 'nitpicky code reviews, stale issues, and green contribution graphs',
  },
  {
    label: 'Wikipedia',
    tag: 'KNOWLEDGE',
    accent: '#34495e',
    pitch: 'Crowdsourced encyclopedia and edit wars for {audience}',
    feature: 'passive-aggressive [citation needed] tags and deep rabbit holes',
  },
  {
    label: 'TikTok',
    tag: 'VIDEO',
    accent: '#881337',
    pitch: 'Algorithmic 15-second vertical brainrot for {audience}',
    feature: 'trending audio loops and unexplainable 2am comment sections',
  },
  {
    label: 'Craigslist',
    tag: 'CLASSIFIEDS',
    accent: '#4a235a',
    pitch: 'Bare-HTML local classifieds and missed connections for {audience}',
    feature: '"no lowballers, I know what I have" listings and sketchy curb alerts',
  },
  {
    label: 'MasterClass',
    tag: 'COURSES',
    accent: '#7d6608',
    pitch: 'Dramatically lit cinematic workshops taught by {audience}',
    feature: 'slow-motion B-roll, PDF workbooks, and ominous cello music',
  },
  {
    label: 'Letterboxd',
    tag: 'CINEMA',
    accent: '#1b4f72',
    pitch: 'Pretentious one-line film logs and top-4 lists for {audience}',
    feature: 'half-star ratings and devastatingly funny review essays',
  },
  {
    label: 'Notion',
    tag: 'WORKSPACE',
    accent: '#2c2c2c',
    pitch: 'Over-engineered second-brain templates for {audience}',
    feature: 'nested databases nobody updates after week two',
  },
  {
    label: 'Zillow',
    tag: 'REAL ESTATE',
    accent: '#1f4e78',
    pitch: 'Late-night real estate doomscrolling for {audience}',
    feature: 'delusional Zestimates and inexplicable carpeted bathrooms',
  },
  {
    label: 'DoorDash',
    tag: 'DELIVERY',
    accent: '#a93226',
    pitch: 'Midnight craving delivery engineered for {audience}',
    feature: 'mystery service fees and cryptic "approaching your porch" alerts',
  },
  {
    label: 'Etsy',
    tag: 'HANDMADE',
    accent: '#a04000',
    pitch: 'Artisanal, small-batch curiosities crafted by {audience}',
    feature: 'hand-stamped packaging and "only 1 left in 9 carts" urgency',
  },
  {
    label: 'Slack',
    tag: 'CHAT',
    accent: '#5b2c6f',
    pitch: 'Hyper-active workplace channels and threads for {audience}',
    feature: 'custom reaction emojis and "quick huddle?" dread',
  },
  {
    label: 'Reddit',
    tag: 'FORUMS',
    accent: '#c0392b',
    pitch: 'Hyper-niche subreddits and AITA debates for {audience}',
    feature: 'strict automods and 9-year-old threads that actually hold the answer',
  },
  {
    label: 'Kickstarter',
    tag: 'CROWDFUND',
    accent: '#1e8449',
    pitch: 'Overly ambitious crowdfunding campaigns by {audience}',
    feature: 'stretch goals, early-bird tiers, and "minor factory delay" updates',
  },
  {
    label: 'Glassdoor',
    tag: 'WORKPLACE',
    accent: '#145a32',
    pitch: 'Anonymous salary leaks and company gossip from {audience}',
    feature: 'blistering "Cons" lists and suspiciously upbeat 5-star HR posts',
  },
  {
    label: 'Cameo',
    tag: 'SHOUTOUTS',
    accent: '#7b241c',
    pitch: 'Personalized 30-second video pep talks from {audience}',
    feature: 'slightly mispronounced names and chaotic front-camera lighting',
  },
  {
    label: 'Fiverr',
    tag: 'GIGS',
    accent: '#1d6f42',
    pitch: 'Oddly specific $5 freelance gigs delivered by {audience}',
    feature: '24-hour rush tiers and questionable portfolio thumbnails',
  },
  {
    label: 'Hinge',
    tag: 'DATING',
    accent: '#4a235a',
    pitch: 'Prompt-based romance designed to be deleted by {audience}',
    feature: 'voice notes, rose limits, and overly earnest "two truths and a lie"',
  },
  {
    label: 'Twitch',
    tag: 'LIVESTREAM',
    accent: '#4a148c',
    pitch: '24/7 chaotic livestreams and chat polls for {audience}',
    feature: 'hydrated-check redemptions and flying emote spam',
  },
  {
    label: 'Robinhood',
    tag: 'FINANCE',
    accent: '#1b5e20',
    pitch: 'Gamified zero-commission micro-investing for {audience}',
    feature: 'digital confetti, reckless options trading, and red line charts',
  },
  {
    label: 'BeReal',
    tag: 'SOCIAL',
    accent: '#1c1c1c',
    pitch: 'Unfiltered 2-minute dual-camera check-ins for {audience}',
    feature: 'brutally honest "14 hours late" badges and double-chin angles',
  },
  {
    label: 'Wordle',
    tag: 'PUZZLES',
    accent: '#7d6608',
    pitch: 'Daily five-letter obsession and spoiler-free grids for {audience}',
    feature: 'yellow-square agony and smug 2-guess group-chat flexing',
  },
  {
    label: 'Venmo',
    tag: 'PAYMENTS',
    accent: '#154360',
    pitch: 'Oddly public emoji-caption split bills for {audience}',
    feature: 'cryptic payment memos and passive-aggressive $4.25 requests',
  },
  {
    label: 'OnlyFans',
    tag: 'CREATOR',
    accent: '#0e6251',
    pitch: 'Exclusive behind-the-scenes subscriber feeds from {audience}',
    feature: 'VIP tip menus and fiercely loyal top-0.1% superfans',
  },
  {
    label: 'Patreon',
    tag: 'PATRONAGE',
    accent: '#943126',
    pitch: 'Tiered monthly memberships supporting {audience}',
    feature: 'bonus Discord roles and end-credits shoutouts',
  },
  {
    label: 'Goodreads',
    tag: 'BOOKS',
    accent: '#5d4037',
    pitch: 'Annual reading challenges and shelf stalking for {audience}',
    feature: 'bloated "Want to Read" piles and unhinged GIF reviews',
  },
  {
    label: 'Shopify',
    tag: 'COMMERCE',
    accent: '#1e6b3a',
    pitch: 'Direct-to-consumer storefront builder for {audience}',
    feature: 'pop-up 10% spin wheels and suspiciously aesthetic dropshipping',
  },
  {
    label: 'Waze',
    tag: 'NAVIGATION',
    accent: '#1f618d',
    pitch: 'Crowdsourced shortcut routing and hazard alerts for {audience}',
    feature: 'reckless left turns across four lanes to save 45 seconds',
  },
  {
    label: 'Depop',
    tag: 'THRIFT',
    accent: '#922b21',
    pitch: 'Vintage thrifting and Y2K reselling curated by {audience}',
    feature: '"bundle for discounts" bios and aggressively styled flat-lays',
  },
  {
    label: 'TaskRabbit',
    tag: 'ERRANDS',
    accent: '#196f3d',
    pitch: 'Same-day odd jobs and IKEA assembly handled by {audience}',
    feature: 'hourly rates, mystery toolkits, and triumphant "before & after" pics',
  },
  {
    label: 'Figma',
    tag: 'DESIGN',
    accent: '#7e5109',
    pitch: 'Multiplayer infinite-canvas collaboration for {audience}',
    feature: 'chaotic floating cursors and 47 frames named "Final_v3_REAL"',
  },
];

export const REEL_2_CONNECTORS = [
  { label: 'For', weight: 9, phrase: '{subject}', mode: 'for' },
  { label: 'But Only For', weight: 2.5, phrase: 'exclusively {subject} (strict verification)', mode: 'only' },
  { label: 'Run By', weight: 2.5, phrase: 'teams of {subject} calling all the shots', mode: 'by' },
  { label: 'Powered By', weight: 2, phrase: 'an overworked backend of {subject}', mode: 'powered' },
  { label: 'For Angry', weight: 2, phrase: 'deeply furious {subject}', mode: 'adj' },
  { label: 'For Rich', weight: 2, phrase: 'old-money billionaire {subject}', mode: 'adj' },
  { label: 'For Retired', weight: 2, phrase: 'freshly retired {subject}', mode: 'adj' },
  { label: 'For Tiny', weight: 2, phrase: 'impossibly miniature {subject}', mode: 'adj' },
  { label: 'For Goth', weight: 2, phrase: 'brooding Victorian-goth {subject}', mode: 'adj' },
  { label: 'For Competitive', weight: 2, phrase: 'hyper-competitive ranked {subject}', mode: 'adj' },
  { label: 'For Introverted', weight: 2, phrase: 'socially exhausted {subject}', mode: 'adj' },
  { label: 'For Haunted', weight: 2, phrase: 'mildly haunted {subject}', mode: 'adj' },
  { label: 'For Chaotic', weight: 2, phrase: 'unsupervised chaotic {subject}', mode: 'adj' },
  { label: 'For Sleepy', weight: 2, phrase: 'chronically drowsy {subject}', mode: 'adj' },
  { label: 'For Medieval', weight: 2, phrase: 'feudal-era {subject}', mode: 'adj' },
  { label: 'For Polite', weight: 1.8, phrase: 'aggressively courteous {subject}', mode: 'adj' },
  { label: 'For Luxury', weight: 1.8, phrase: 'members-only velvet-rope {subject}', mode: 'adj' },
  { label: 'For Amateur', weight: 1.8, phrase: 'enthusiastic beginner {subject}', mode: 'adj' },
  { label: 'For Overworked', weight: 1.8, phrase: 'burnt-out 9-to-5 {subject}', mode: 'adj' },
  { label: 'For Cursed', weight: 1.8, phrase: 'questionably cursed {subject}', mode: 'adj' },
  { label: 'For Underground', weight: 1.8, phrase: 'secret-society {subject}', mode: 'adj' },
  { label: 'For Unemployed', weight: 1.8, phrase: 'between-gigs {subject}', mode: 'adj' },
  { label: 'Rated By', weight: 1.8, phrase: 'a ruthless panel of {subject}', mode: 'by' },
  { label: 'Approved By', weight: 1.6, phrase: 'a strict guild of {subject}', mode: 'by' },
];

export const REEL_3_SUBJECTS = [
  { label: 'Ducks', vibe: 'pond regulars with strong opinions on sourdough crumbs' },
  { label: 'Pigeons', vibe: 'urban roof diplomats and discarded-fry connoisseurs' },
  { label: 'Raccoons', vibe: 'midnight dumpster entrepreneurs with tiny clever hands' },
  { label: 'Houseplants', vibe: 'dramatic ferns that faint if looked at incorrectly' },
  { label: 'Ghosts', vibe: 'Victorian attic tenants rattling pipes at 3am' },
  { label: 'Sourdough', vibe: 'needy bubbling starters demanding daily validation' },
  { label: 'Capybaras', vibe: 'radically chill rodents vibing with citrus fruits' },
  { label: 'Crows', vibe: 'shiny-trinket collectors who hold multi-year grudges' },
  { label: 'Ferrets', vibe: 'chaotic noodle thieves hiding your left socks' },
  { label: 'Bees', vibe: 'pollen logistics workers obsessed with hexagonal UX' },
  { label: 'Cats', vibe: 'unbothered landlords knocking water glasses off tables' },
  { label: 'Toads', vibe: 'moss-dwelling philosophers staring into the abyss' },
  { label: 'Grandmas', vibe: 'knitwear moguls armed with secret cookie recipes' },
  { label: 'Goblins', vibe: 'cave-dwelling hoarders of mysterious brass buttons' },
  { label: 'Alpacas', vibe: 'fluffy highland divas with impeccable fringe bangs' },
  { label: 'Squirrels', vibe: 'caffeinated acorn day-traders forgetting their passwords' },
  { label: 'Dads', vibe: 'thermostat guardians with pristine grass-stained sneakers' },
  { label: 'Opossums', vibe: 'dramatic nocturnal screamers who actually do great PR' },
  { label: 'Wizards', vibe: 'bearded tower shut-ins pondering orbs on dial-up' },
  { label: 'Lobsters', vibe: 'armored crustacean aristocrats refusing to age' },
  { label: 'Moths', vibe: 'unapologetic porch-lamp maximalists' },
  { label: 'Penguins', vibe: 'tuxedo-clad pebble romantics waddling on ice' },
  { label: 'Geese', vibe: 'fearless park-path menaces who woke up choosing chaos' },
  { label: 'Snails', vibe: 'mobile-home minimalists moving at a thoughtful pace' },
  { label: 'Hedgehogs', vibe: 'spiky introverts curling up at the slightest small talk' },
  { label: 'Vampires', vibe: 'night-shift aesthetes allergic to garlic bread' },
  { label: 'Gargoyles', vibe: 'cathedral rooftop people-watchers with stiff necks' },
  { label: 'Baristas', vibe: 'oat-milk alchemists judging your 4pm espresso order' },
  { label: 'Turtles', vibe: 'armored zen masters playing the 150-year long game' },
  { label: 'Owls', vibe: 'night-owl intellectuals rotating heads 270 degrees' },
  { label: 'Mushrooms', vibe: 'subterranean mycelium networkers thriving in damp shade' },
  { label: 'Koi Fish', vibe: 'serene pond celebrities expecting hand-fed pellets' },
  { label: 'Bonsai', vibe: 'tiny ancient trees requiring millimeter-level pruning' },
  { label: 'Robots', vibe: 'earnest steel interns struggling with sidewalk CAPTCHAs' },
  { label: 'Knights', vibe: 'chivalrous tin-can commuters polishing broadswords' },
  { label: 'Seagulls', vibe: 'shameless boardwalk heist operatives eyeing your fries' },
  { label: 'Axolotls', vibe: 'perpetually smiling aquatic enigmas regenerating vibes' },
  { label: 'Bears', vibe: 'salmon-driven seasonal sleepers optimizing hibernation' },
  { label: 'Octopuses', vibe: 'eight-armed escape artists solving jars out of boredom' },
  { label: 'Flamingos', vibe: 'one-legged neon socialites thriving on shrimp aesthetics' },
  { label: 'Cacti', vibe: 'sun-loving low-maintenance minimalists with boundaries' },
  { label: 'Clowns', vibe: 'oversized-shoe commuters carpooling 14 deep' },
  { label: 'Llamas', vibe: 'dramatic Andean critics ready to spit on bad takes' },
  { label: 'Hamsters', vibe: 'wheel-sprinting hoarders with cheek-pouch portfolios' },
  { label: 'Crabs', vibe: 'sideways-walking beach debaters with sharp pincers' },
  { label: 'Bakers', vibe: '4am flour-dusted perfectionists obsessing over crumb structure' },
];

export const INITIAL_COMBO = [
  REEL_1_PLATFORMS[0],  // Tinder
  REEL_2_CONNECTORS[0], // For
  REEL_3_SUBJECTS[0],   // Ducks
];

export function pickWeightedConnector(excludeLabel = null) {
  const pool = excludeLabel
    ? REEL_2_CONNECTORS.filter((c) => c.label !== excludeLabel)
    : REEL_2_CONNECTORS;
  const total = pool.reduce((sum, item) => sum + (item.weight || 1), 0);
  let r = Math.random() * total;
  for (const item of pool) {
    r -= item.weight || 1;
    if (r <= 0) return item;
  }
  return pool[0];
}

export function pickRandomFrom(list, excludeLabel = null) {
  const pool = excludeLabel ? list.filter((i) => i.label !== excludeLabel) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function buildPitch(r1, r2, r3) {
  const audiencePhrase = r2.phrase.replace('{subject}', r3.label.toLowerCase());
  const headline = r1.pitch.replace('{audience}', audiencePhrase);
  return `${headline} — built around ${r1.feature}, tailored for ${r3.vibe}.`;
}

export function buildIdeaTitle(r1, r2, r3) {
  return `${r1.label} — ${r2.label} — ${r3.label}`;
}

export function buildAgentPrompt(r1, r2, r3) {
  const title = `${r1.label} ${r2.label.toLowerCase()} ${r3.label.toLowerCase()}`;
  const pitch = buildPitch(r1, r2, r3);
  return `Build a playful, high-craft interactive web app for "${title}".\n\nConcept: ${pitch}\n\nRequirements:\n- Design a distinctive visual identity and copy voice tailored specifically to ${r3.label.toLowerCase()} (${r3.vibe}).\n- Include core interactive flows inspired by ${r1.label} (${r1.feature}).\n- Seed it with hilarious, realistic sample data and make the main interaction immediately playable without login.`;
}
