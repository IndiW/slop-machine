// Option 3: Design-Jam Creative Spark Deck (100% Local — Zero API calls, zero tokens)
// Three evocative dials: DOMAIN x LENS x CONSTRAINT
// Deliberately open-ended on the drums, crisp 1-line framing question in the modal,
// and a clean structured creative brief when you click "Copy Build Prompt".

export const READY_REEL_WORDS = [
  { label: 'PULL', tag: 'READY', accent: '#8f1d18', isPlaceholder: true },
  { label: 'THE', tag: 'READY', accent: '#7d5214', isPlaceholder: true },
  { label: 'LEVER', tag: 'READY', accent: '#8f1d18', isPlaceholder: true },
];

// REEL 1: DOMAIN — real-world problems, everyday human moments & playful wildcards
export const REEL_1_DOMAINS = [
  { label: 'Food Waste', tag: 'DOMAIN', phrase: 'food waste', note: 'surplus groceries, ugly produce, and closing-time leftovers', accent: '#1e6b3a' },
  { label: 'Rent', tag: 'DOMAIN', phrase: 'renting & landlords', note: 'leases, deposits, repairs, and housing transparency', accent: '#1f4e78' },
  { label: 'Loneliness', tag: 'DOMAIN', phrase: 'making friends as an adult', note: 'low-pressure connection in modern cities', accent: '#5b2c6f' },
  { label: 'Burnout', tag: 'DOMAIN', phrase: 'burnout & rest', note: 'overwork, boundaries, and slowing down', accent: '#7b241c' },
  { label: 'Transit', tag: 'DOMAIN', phrase: 'public transit', note: 'ghost buses, delays, routes, and daily commutes', accent: '#154360' },
  { label: 'Sidewalks', tag: 'DOMAIN', phrase: 'city sidewalks & streets', note: 'accessibility, crosswalks, bike lanes, and neighborhood care', accent: '#2c3e50' },
  { label: 'Healthcare', tag: 'DOMAIN', phrase: 'healthcare & bills', note: 'opaque pricing, wait times, and navigating clinics', accent: '#145a32' },
  { label: 'Subscriptions', tag: 'DOMAIN', phrase: 'subscription creep', note: 'forgotten recurring charges and cancel mazes', accent: '#922b21' },
  { label: 'Privacy', tag: 'DOMAIN', phrase: 'digital privacy', note: 'tracking, terms of service, and personal data', accent: '#1c2833' },
  { label: 'Repair', tag: 'DOMAIN', phrase: 'fixing broken things', note: 'repairing gear, lending tools, and fighting throwaway culture', accent: '#7e5109' },
  { label: 'Lost Pets', tag: 'DOMAIN', phrase: 'lost neighborhood pets', note: 'sightings, search grids, and bringing animals home', accent: '#a04000' },
  { label: 'Sleep', tag: 'DOMAIN', phrase: 'bad sleep habits', note: '2am scrolling, wind-down rituals, and morning regret', accent: '#283747' },
  { label: 'Budgeting', tag: 'DOMAIN', phrase: 'everyday money stress', note: 'splitting costs, hidden fees, and stretching a paycheck', accent: '#196f3d' },
  { label: 'Climate', tag: 'DOMAIN', phrase: 'local climate action', note: 'heatwaves, urban shade, energy, and neighborhood resilience', accent: '#117a65' },
  { label: 'Roommates', tag: 'DOMAIN', phrase: 'living with roommates', note: 'shared chores, fridge diplomacy, and house peace', accent: '#884ea0' },
  { label: 'Small Talk', tag: 'DOMAIN', phrase: 'awkward small talk', note: 'elevators, mixers, and surviving dry conversations', accent: '#b7410e' },
  { label: 'Parking', tag: 'DOMAIN', phrase: 'city parking', note: 'confusing street signs, tow zones, and finding a spot', accent: '#2e4053' },
  { label: 'Meetings', tag: 'DOMAIN', phrase: 'pointless meetings', note: 'calendar bloat, sync fatigue, and async escape hatches', accent: '#6c3483' },
  { label: 'Leftovers', tag: 'DOMAIN', phrase: 'random fridge leftovers', note: 'turning three sad ingredients into dinner', accent: '#9a5b13' },
  { label: 'First Dates', tag: 'DOMAIN', phrase: 'first dates', note: 'icebreakers, weird spots, and honest vibes', accent: '#a93226' },
  { label: 'Moving', tag: 'DOMAIN', phrase: 'moving apartments', note: 'boxes, stairs, neighborhoods, and starting fresh', accent: '#5d4037' },
  { label: 'Tipping', tag: 'DOMAIN', phrase: 'modern tipping culture', note: 'swivel checkout tablets and unclear etiquette', accent: '#7d6608' },
  { label: 'Procrastination', tag: 'DOMAIN', phrase: 'procrastination', note: 'avoiding tiny tasks and tricking yourself into starting', accent: '#881337' },
  { label: 'Noise', tag: 'DOMAIN', phrase: 'city noise & quiet', note: 'loud blocks, leaf blowers, and finding peaceful corners', accent: '#34495e' },
  { label: 'Group Trips', tag: 'DOMAIN', phrase: 'planning group trips', note: 'endless polls, budgets, and herding friends', accent: '#1b4f72' },
  { label: 'Local Ducks', tag: 'DOMAIN', phrase: 'local park ducks', note: 'territorial waterfowl, bread politics, and pond lore', accent: '#1d6f42' },
  { label: 'City Pigeons', tag: 'DOMAIN', phrase: 'city pigeons', note: 'fearless urban birds and sidewalk fry heists', accent: '#4d5656' },
  { label: 'Houseplants', tag: 'DOMAIN', phrase: 'dramatic houseplants', note: 'keeping moody ferns alive on a windowsill', accent: '#1e8449' },
  { label: 'Raccoons', tag: 'DOMAIN', phrase: 'neighborhood raccoons', note: 'midnight trash-can engineering and backyard lore', accent: '#4a235a' },
  { label: 'Ghosts', tag: 'DOMAIN', phrase: 'old-apartment ghosts', note: '3am radiator noises and mildly haunted rooms', accent: '#512e5f' },
];

// REEL 2: LENS — creative metaphor, format, or familiar mental model
export const REEL_2_LENSES = [
  { label: 'Tinder-Style', tag: 'LENS', phrase: 'a Tinder-style', note: 'swipe-to-match cards and instant pairing' },
  { label: 'Waze-Style', tag: 'LENS', phrase: 'a Waze-style', note: 'crowd-reported live pins and hazard alerts' },
  { label: 'Zillow-Style', tag: 'LENS', phrase: 'a Zillow-style', note: 'browsable listings, maps, and absurdly specific filters' },
  { label: 'Duolingo-Style', tag: 'LENS', phrase: 'a Duolingo-style', note: 'bite-sized daily drills, streaks, and gentle guilt' },
  { label: 'Museum', tag: 'LENS', phrase: 'an interactive museum', note: 'curated exhibits, plaques, and audio-guide energy' },
  { label: 'Courtroom', tag: 'LENS', phrase: 'a courtroom', note: 'cases, evidence, stranger juries, and gavel verdicts' },
  { label: 'Stock Market', tag: 'LENS', phrase: 'a stock-market', note: 'live tickers, rising/falling hype, and portfolios' },
  { label: 'Field Guide', tag: 'LENS', phrase: 'a field-guide', note: 'illustrated taxonomy, rarity tiers, and sighting logs' },
  { label: 'Confessional', tag: 'LENS', phrase: 'a confessional', note: 'candid dropbox submissions and quiet empathy or judgment' },
  { label: 'Time Capsule', tag: 'LENS', phrase: 'a time-capsule', note: 'sealed entries that unlock on a future date' },
  { label: 'Multiplayer', tag: 'LENS', phrase: 'a tiny multiplayer', note: 'real-time shared room with strangers or friends' },
  { label: 'Heatmap', tag: 'LENS', phrase: 'a live heatmap', note: 'geographic intensity pulses from fresh community pings' },
  { label: 'Barter', tag: 'LENS', phrase: 'a barter-exchange', note: 'zero-cash swapping of goods, favors, or skills' },
  { label: 'Betting Pool', tag: 'LENS', phrase: 'a prediction-market', note: 'play-money odds and mundane outcome wagers' },
  { label: 'Hotline', tag: 'LENS', phrase: 'a hotline', note: 'one-question queue paired with a real human reply' },
  { label: 'Escape Room', tag: 'LENS', phrase: 'an escape-room', note: 'step-by-step clues, timers, and playful puzzles' },
  { label: 'Horoscope', tag: 'LENS', phrase: 'a daily-horoscope', note: 'mystical readings and oddly accurate forecasts' },
  { label: 'Scoreboard', tag: 'LENS', phrase: 'a report-card', note: 'blunt A-to-F grades across three clear metrics' },
  { label: 'Ritual', tag: 'LENS', phrase: 'a 2-minute ritual', note: 'calm, tactile daily check-in with clear closure' },
  { label: 'Simulator', tag: 'LENS', phrase: 'a sandbox simulator', note: 'interactive sliders showing immediate ripple effects' },
  { label: 'Archive', tag: 'LENS', phrase: 'a living archive', note: 'searchable community timeline and preserved artifacts' },
  { label: 'Bounty Board', tag: 'LENS', phrase: 'a bounty-board', note: 'small local quests claimed on proof of completion' },
  { label: 'Alibi', tag: 'LENS', phrase: 'an alibi-generator', note: 'tailored scripts, cover stories, and escape routes' },
  { label: 'Radio Station', tag: 'LENS', phrase: 'a pirate-radio', note: 'ambient live stream, call-ins, and late-night vibes' },
];

// REEL 3: CONSTRAINT — sharp design-jam constraint or flavor/vibe
export const REEL_3_CONSTRAINTS = [
  { label: 'Under 60s', tag: 'CONSTRAINT', phrase: 'finished in under 60 seconds', note: 'hard 1-minute interaction budget' },
  { label: 'No Login', tag: 'CONSTRAINT', phrase: 'with zero accounts or logins', note: 'works instantly the moment the page opens' },
  { label: 'Expires Midnight', tag: 'CONSTRAINT', phrase: 'where everything wipes at midnight', note: 'daily clean slate with zero stale clutter' },
  { label: 'Hyper-Local', tag: 'CONSTRAINT', phrase: 'locked to a 10-minute walk', note: 'strictly neighborhood-scale geography' },
  { label: 'Zero Budget', tag: 'CONSTRAINT', phrase: 'built strictly for $0 budgets', note: 'free alternatives only, zero upsells' },
  { label: 'One Button', tag: 'CONSTRAINT', phrase: 'controlled by a single giant button', note: 'radical one-tap simplicity' },
  { label: 'Offline-First', tag: 'CONSTRAINT', phrase: 'that works completely offline', note: 'zero signal required, printable fallback' },
  { label: 'Voice Only', tag: 'CONSTRAINT', phrase: 'using only short voice notes', note: 'no typing—raw human voice and tone' },
  { label: 'With Receipts', tag: 'CONSTRAINT', phrase: 'where every post needs proof', note: 'photo, screenshot, or timestamp required' },
  { label: 'Anonymous', tag: 'CONSTRAINT', phrase: '100% anonymous by default', note: 'no profiles, no clout chasing' },
  { label: 'Dead Serious', tag: 'CONSTRAINT', phrase: 'played completely dead-serious', note: 'straight-faced, dignified institutional tone' },
  { label: 'Cozy', tag: 'CONSTRAINT', phrase: 'with a warm, cozy vibe', note: 'gentle pacing, zero stress or urgency' },
  { label: 'Brutally Honest', tag: 'CONSTRAINT', phrase: 'with zero polite corporate fluff', note: 'blunt, refreshing candor everywhere' },
  { label: 'Petty', tag: 'CONSTRAINT', phrase: 'built for gloriously petty stakes', note: 'celebrates tiny everyday grievances' },
  { label: 'Retro 90s', tag: 'CONSTRAINT', phrase: 'styled like the 1998 web', note: 'classic tables, pixel charm, zero bloat' },
  { label: 'For Introverts', tag: 'CONSTRAINT', phrase: 'with zero awkward social friction', note: 'no phone calls, no small talk required' },
  { label: 'Night Only', tag: 'CONSTRAINT', phrase: 'only open between 10 PM and 5 AM', note: 'sleeps all day, alive after hours' },
  { label: 'No Algorithms', tag: 'CONSTRAINT', phrase: 'with zero algorithmic feeds', note: 'chronological or pure shuffle only' },
  { label: 'Tiny Stakes', tag: 'CONSTRAINT', phrase: 'backed by $1–$5 micro-stakes', note: 'small skin in the game keeps people honest' },
  { label: 'Chaotic', tag: 'CONSTRAINT', phrase: 'with an optional chaos knob', note: 'starts useful, can escalate into pure mischief' },
  { label: 'Analog Vibe', tag: 'CONSTRAINT', phrase: 'styled like a paper receipt or stamp form', note: 'tactile physical stationery aesthetic' },
  { label: 'Printable', tag: 'CONSTRAINT', phrase: 'designed to be printed on one sheet', note: 'bridges screen to fridge, bulletin board, or pocket' },
  { label: 'Competitive', tag: 'CONSTRAINT', phrase: 'turned into a friendly leaderboard', note: 'lightweight rankings and streaks' },
  { label: 'For Ducks', tag: 'CONSTRAINT', phrase: 'secretly rated by local ducks', note: 'unnecessary waterfowl commentary baked in' },
];

export function pickRandomFrom(list, excludeLabels = new Set()) {
  const pool = list.filter((item) => !excludeLabels.has(item.label));
  const source = pool.length > 0 ? pool : list;
  return source[Math.floor(Math.random() * source.length)];
}

// Crisp, natural 1-line design-jam framing question (100% local, zero mad-lib collisions)
export function synthesizeIdea(r1, r2, r3) {
  const framing = `Design ${r2.phrase} website for ${r1.phrase} — ${r3.phrase}.`;
  return {
    comboLine: `${r1.label} × ${r2.label} × ${r3.label}`,
    framing,
    notes: `${r1.note} · ${r2.note} · ${r3.note}`,
  };
}

// Structured creative brief for pasting straight into an AI coding tool (or whiteboard)
export function buildAgentPrompt(r1, r2, r3) {
  const idea = synthesizeIdea(r1, r2, r3);
  return `Build a cohesive, immediately playable web app from this 3-part design prompt:

- Domain: ${r1.label} (${r1.note})
- Creative Lens: ${r2.label} (${r2.note})
- Constraint: ${r3.label} (${r3.note})

Prompt: ${idea.framing}

Direction:
- Interpret the combination cohesively—lean into either its genuine real-world usefulness or its humor, whichever makes the strongest product.
- Build one sharp, tactile core interaction around the ${r2.label.toLowerCase()} lens while strictly honoring the "${r3.label}" constraint.
- Seed it with realistic, witty sample data so it is immediately usable with zero setup.`;
}
