// Option 1: The Metaphor Machine (100% Local — Zero API calls, zero tokens)
// Reel 1 (CONCEPT): Familiar app, system, or institution
// Reel 2 (WORLD): Real-world problem, everyday friction, or silly subject
// Reel 3 (VIBE): Tone / energy — never clashes logically with the metaphor

export const READY_REEL_WORDS = [
  { label: 'PULL', tag: 'READY', accent: '#8f1d18', isPlaceholder: true },
  { label: 'THE', tag: 'READY', accent: '#7d5214', isPlaceholder: true },
  { label: 'LEVER', tag: 'READY', accent: '#8f1d18', isPlaceholder: true },
];

// REEL 1: FAMILIAR CONCEPT / APP / INSTITUTION
export const REEL_1_CONCEPTS = [
  {
    label: 'Tinder',
    tag: 'CONCEPT',
    accent: '#b92b27',
    action: 'Swipe right to match on',
    mechanics: 'swipeable card deck, instant matches, and blunt profile prompts',
  },
  {
    label: 'Zillow',
    tag: 'CONCEPT',
    accent: '#1f4e78',
    action: 'Browse map listings & "Zestimates" for',
    mechanics: 'interactive map pins, absurd filters, and estimated value badges',
  },
  {
    label: 'Waze',
    tag: 'CONCEPT',
    accent: '#1b6088',
    action: 'Crowd-report live hazards & hotspots for',
    mechanics: 'live map alerts, upvoted sightings, and real-time warnings',
  },
  {
    label: 'Duolingo',
    tag: 'CONCEPT',
    accent: '#1e6b3a',
    action: 'Daily bite-sized drills & streaks for',
    mechanics: '60-second lessons, XP progress bars, and relentless streak reminders',
  },
  {
    label: 'Yelp',
    tag: 'CONCEPT',
    accent: '#9e2a2b',
    action: 'Brutally specific 1-to-5 star reviews of',
    mechanics: 'star ratings, unfiltered photo reviews, and defensive replies',
  },
  {
    label: 'Stock Market',
    tag: 'CONCEPT',
    accent: '#145a32',
    action: 'Live fluctuating share prices & ticker charts for',
    mechanics: 'real-time price tickers, buy/sell buttons, and hype crashes',
  },
  {
    label: 'LinkedIn',
    tag: 'CONCEPT',
    accent: '#154360',
    action: 'Humblebrag posts, endorsements, and job titles for',
    mechanics: '"thrilled to announce" feeds, skill endorsements, and corporate jargon',
  },
  {
    label: 'Airbnb',
    tag: 'CONCEPT',
    accent: '#a93226',
    action: 'Book questionable spots with steep cleaning fees for',
    mechanics: 'superhost badges, house-rule lists, and suspiciously high fees',
  },
  {
    label: 'Glassdoor',
    tag: 'CONCEPT',
    accent: '#196f3d',
    action: 'Anonymous insider leaks & honest ratings for',
    mechanics: 'pros/cons breakdowns, real numbers, and blunt red-flag warnings',
  },
  {
    label: 'Courtroom',
    tag: 'CONCEPT',
    accent: '#7b241c',
    action: 'Put everyday offenders on public trial with a jury for',
    mechanics: 'two-sided case dockets, evidence exhibits, and stranger verdicts',
  },
  {
    label: 'Wikipedia',
    tag: 'CONCEPT',
    accent: '#2c3e50',
    action: 'Crowdsourced rabbit-hole articles & edit wars over',
    mechanics: 'hyperlinked wiki pages, [citation needed] tags, and revision drama',
  },
  {
    label: 'Strava',
    tag: 'CONCEPT',
    accent: '#b7410e',
    action: 'GPS tracking, pace splits, and kudos leaderboards for',
    mechanics: 'activity maps, local legend crowns, and competitive stat charts',
  },
  {
    label: 'Spotify',
    tag: 'CONCEPT',
    accent: '#1d6f42',
    action: 'Algorithmic mixes & year-end Wrapped recaps of',
    mechanics: 'hyper-specific mood playlists, stats cards, and shareable recaps',
  },
  {
    label: 'Craigslist',
    tag: 'CONCEPT',
    accent: '#4a235a',
    action: 'Bare-HTML local classifieds & missed connections for',
    mechanics: 'plain blue links, neighborhood listings, and "no lowballers" posts',
  },
  {
    label: 'Uber',
    tag: 'CONCEPT',
    accent: '#1c242b',
    action: 'On-demand dispatch, surge pricing, and 5-star ratings for',
    mechanics: 'live ETA tracking, dynamic surge multipliers, and mutual ratings',
  },
  {
    label: 'Netflix',
    tag: 'CONCEPT',
    accent: '#922b21',
    action: 'Binge-worthy prestige originals & sudden cancellations about',
    mechanics: 'dramatic episode rows, top-10 rankings, and "still watching?" prompts',
  },
  {
    label: 'Venmo',
    tag: 'CONCEPT',
    accent: '#1f618d',
    action: 'Oddly public emoji-caption split transactions for',
    mechanics: 'public payment feeds, cryptic emoji memos, and petty requests',
  },
  {
    label: 'Museum',
    tag: 'CONCEPT',
    accent: '#5d4037',
    action: 'Velvet-rope exhibits, plaques, and audio guides dedicated to',
    mechanics: 'curated gallery rooms, formal wall plaques, and artifact zoom views',
  },
  {
    label: 'Horoscope',
    tag: 'CONCEPT',
    accent: '#5b2c6f',
    action: 'Daily weirdly accurate forecasts & compatibility charts for',
    mechanics: 'daily mystical readings, sign matchups, and ominous luck meters',
  },
  {
    label: 'Kickstarter',
    tag: 'CONCEPT',
    accent: '#1e8449',
    action: 'Crowdfunding tiers, stretch goals, and factory delays for',
    mechanics: 'funding progress bars, early-bird rewards, and optimistic timelines',
  },
  {
    label: 'DMV',
    tag: 'CONCEPT',
    accent: '#34495e',
    action: 'Take-a-number queues, stamped forms, and bureaucratic hoops for',
    mechanics: 'ticket counters, rubber stamps, and painfully strict paperwork',
  },
  {
    label: 'Escape Room',
    tag: 'CONCEPT',
    accent: '#7d6608',
    action: 'Timed clues, locked doors, and frantic teamwork around',
    mechanics: 'countdown clocks, hidden clues, and step-by-step escape puzzles',
  },
  {
    label: 'Letterboxd',
    tag: 'CONCEPT',
    accent: '#283747',
    action: 'Pretentious one-line logs and Top-4 rankings for',
    mechanics: 'half-star ratings, diary logs, and devastatingly funny 1-line reviews',
  },
  {
    label: 'Substack',
    tag: 'CONCEPT',
    accent: '#ba4a00',
    action: 'Paywalled Sunday hot-takes and subscriber rants about',
    mechanics: 'long-form essays, paid tier teasers, and heated comment threads',
  },
];

// REEL 2: REAL PROBLEM OR SILLY WORLD
export const REEL_2_WORLDS = [
  {
    label: 'Rent',
    tag: 'WORLD',
    subject: 'sketchy landlords, hidden deposit traps, and apartments with broken heat',
  },
  {
    label: 'Food Waste',
    tag: 'WORLD',
    subject: 'closing-time bakery extras and surplus neighborhood groceries',
  },
  {
    label: 'Small Talk',
    tag: 'WORLD',
    subject: 'elevator silence, awkward mixers, and painful "crazy weather" replies',
  },
  {
    label: 'Burnout',
    tag: 'WORLD',
    subject: 'overloaded calendars, Sunday scaries, and guilt-free quitting',
  },
  {
    label: 'Parking',
    tag: 'WORLD',
    subject: 'riddle-like street signs, open spots, and predatory tow zones',
  },
  {
    label: 'Roommates',
    tag: 'WORLD',
    subject: 'unwashed pans, fridge theft, and thermostat wars',
  },
  {
    label: 'Transit',
    tag: 'WORLD',
    subject: 'ghost buses, stalled trains, and whether your ride is actually coming',
  },
  {
    label: 'Sleep',
    tag: 'WORLD',
    subject: '2am doomscrolling, broken bedtimes, and morning regret',
  },
  {
    label: 'Junk Fees',
    tag: 'WORLD',
    subject: 'surprise checkout surcharges and fake "convenience" fees',
  },
  {
    label: 'First Dates',
    tag: 'WORLD',
    subject: 'awkward coffee spots, red flags, and emergency bailout plans',
  },
  {
    label: 'Meetings',
    tag: 'WORLD',
    subject: 'bloated calendar invites that should have been a 2-line Slack',
  },
  {
    label: 'Ghosting',
    tag: 'WORLD',
    subject: 'vanishing recruiters, dead chats, and post-interview silence',
  },
  {
    label: 'Lost Pets',
    tag: 'WORLD',
    subject: 'neighborhood pet sightings, runaway dogs, and block search grids',
  },
  {
    label: 'Sidewalks',
    tag: 'WORLD',
    subject: 'broken curb ramps, flooded crosswalks, and blocked bike lanes',
  },
  {
    label: 'Subscriptions',
    tag: 'WORLD',
    subject: 'vampire monthly charges and impossible cancel buttons',
  },
  {
    label: 'Tipping',
    tag: 'WORLD',
    subject: 'swivel-tablet checkout guilt and 25% default buttons',
  },
  {
    label: 'Leftovers',
    tag: 'WORLD',
    subject: 'random 9pm fridge scraps before caving to $34 delivery',
  },
  {
    label: 'Procrastination',
    tag: 'WORLD',
    subject: 'reorganizing your desk for 3 hours instead of sending one email',
  },
  {
    label: 'Healthcare',
    tag: 'WORLD',
    subject: 'mystery clinic bills, real out-of-pocket prices, and ER wait times',
  },
  {
    label: 'Local Ducks',
    tag: 'WORLD',
    subject: 'prime park benches, aggressive mallards, and breadcrumb politics',
  },
  {
    label: 'City Pigeons',
    tag: 'WORLD',
    subject: 'fearless urban birds, prime rooftops, and french-fry heists',
  },
  {
    label: 'Houseplants',
    tag: 'WORLD',
    subject: 'dramatic ferns, dying succulents, and moody fiddle-leaf figs',
  },
  {
    label: 'Raccoons',
    tag: 'WORLD',
    subject: 'midnight dumpster heists and undefeated trash-can latches',
  },
  {
    label: 'Ghosts',
    tag: 'WORLD',
    subject: 'suspiciously creaky apartments and 3am radiator bangs',
  },
];

// REEL 3: PURE ENERGY / TONE (never contradicts any Reel 1 x Reel 2 metaphor)
export const REEL_3_VIBES = [
  {
    label: 'Dead Serious',
    tag: 'VIBE',
    phrase: 'played completely straight-faced, like a $100M serious institution.',
  },
  {
    label: 'Hyper-Local',
    tag: 'VIBE',
    phrase: 'locked strictly to your immediate 10-minute neighborhood.',
  },
  {
    label: 'Petty',
    tag: 'VIBE',
    phrase: 'dialed up for gloriously minor, low-stakes grievances.',
  },
  {
    label: 'Cozy',
    tag: 'VIBE',
    phrase: 'wrapped in warm, gentle, zero-stress vibes.',
  },
  {
    label: 'Competitive',
    tag: 'VIBE',
    phrase: 'turned into a ruthless ranked leaderboard with streaks.',
  },
  {
    label: 'Brutally Honest',
    tag: 'VIBE',
    phrase: 'with zero corporate politeness—pure unvarnished truth.',
  },
  {
    label: 'Retro 90s',
    tag: 'VIBE',
    phrase: 'styled like a raw 1998 HTML website with zero bloat.',
  },
  {
    label: 'Anonymous',
    tag: 'VIBE',
    phrase: '100% anonymous with zero logins or profiles.',
  },
  {
    label: 'Passive-Aggressive',
    tag: 'VIBE',
    phrase: 'written in impeccably polite, devastatingly classy shade.',
  },
  {
    label: 'Chaotic',
    tag: 'VIBE',
    phrase: 'engineered to escalate quickly into hilarious mischief.',
  },
  {
    label: 'Luxury',
    tag: 'VIBE',
    phrase: 'styled like a velvet-rope, members-only luxury brand.',
  },
  {
    label: 'Over-Engineered',
    tag: 'VIBE',
    phrase: 'packed with absurdly detailed telemetry, charts, and pro analytics.',
  },
  {
    label: 'Guilt-Trippy',
    tag: 'VIBE',
    phrase: 'complete with needy reminders and disappointed notifications.',
  },
  {
    label: 'Dramatic',
    tag: 'VIBE',
    phrase: 'treated like a high-stakes prestige HBO thriller.',
  },
  {
    label: 'Zero Login',
    tag: 'VIBE',
    phrase: 'open the page and use it in 5 seconds flat, no signup.',
  },
  {
    label: 'Unfiltered',
    tag: 'VIBE',
    phrase: 'raw, messy, real human takes with zero algorithm.',
  },
];

export function pickRandomFrom(list, excludeLabels = new Set()) {
  const pool = list.filter((item) => !excludeLabels.has(item.label));
  const source = pool.length > 0 ? pool : list;
  return source[Math.floor(Math.random() * source.length)];
}

export function synthesizeIdea(r1, r2, r3) {
  const headline = `${r1.label} for ${r2.label}`;
  const pitch = `${r1.action} ${r2.subject} — ${r3.phrase}`;
  return {
    headline,
    vibe: r3.label,
    comboLine: `${r1.label} · ${r2.label} · ${r3.label}`,
    pitch,
  };
}

export function buildAgentPrompt(r1, r2, r3) {
  const idea = synthesizeIdea(r1, r2, r3);
  return `Build an interactive, high-craft web app for "${idea.headline}" (Vibe: ${r3.label}).

Core Concept:
${idea.pitch}

Key Details:
- Familiar metaphor (${r1.label}): build around ${r1.mechanics}.
- Subject world (${r2.label}): tailored specifically to ${r2.subject}.
- Tone / Energy (${r3.label}): ${r3.phrase}

Seed it with 6–8 sharp, realistic (or hilarious) sample entries so the core interaction works immediately with no login required.`;
}
