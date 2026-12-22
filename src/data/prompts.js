// 100% Local Client-Side Idea Engine (Zero API calls, zero tokens)
// Concise, high-signal website ideas blending real-world friction with playful twists.

export const READY_REEL_WORDS = [
  { label: 'PULL', tag: 'READY', accent: '#8f1d18', isPlaceholder: true },
  { label: 'THE', tag: 'INSERT LUCK', accent: '#7d5214', isPlaceholder: true },
  { label: 'LEVER', tag: 'PULL DOWN', accent: '#8f1d18', isPlaceholder: true },
];

// REEL 1: Format / Mechanism
export const REEL_1_MECHANICS = [
  {
    label: 'Ledger',
    tag: 'FORMAT',
    accent: '#1f4e78',
    noun: 'public ledger',
    action: 'log dated entries so hidden patterns become searchable',
    ui: 'searchable address/item ledger with verified entries',
    titleFmt: (d) => `${d} Ledger`,
    tone: 'useful',
  },
  {
    label: 'Bounty',
    tag: 'FORMAT',
    accent: '#9a5b13',
    noun: 'micro-bounty board',
    action: 'post tiny rewards for fixing or verifying real annoyances',
    ui: 'pinboard of small tasks with photo-proof claims',
    titleFmt: (d) => `${d} Bounties`,
    tone: 'useful',
  },
  {
    label: 'Tribunal',
    tag: 'FORMAT',
    accent: '#7b241c',
    noun: 'stranger tribunal',
    action: 'submit two-sided disputes to a 5-stranger jury for a binding verdict',
    ui: 'rapid case docket with gavel voting',
    titleFmt: (d) => `${d} Tribunal`,
    tone: 'silly',
  },
  {
    label: 'Swap',
    tag: 'FORMAT',
    accent: '#1e6b3a',
    noun: 'barter board',
    action: 'trade surplus goods, tools, or favors with zero cash',
    ui: 'instant claim grid with trade offers',
    titleFmt: (d) => `${d} Swap`,
    tone: 'useful',
  },
  {
    label: 'Heatmap',
    tag: 'FORMAT',
    accent: '#b7410e',
    noun: 'live heatmap',
    action: 'drop one-tap pings so everyone spots real-time hotspots',
    ui: 'interactive neighborhood map with decaying pins',
    titleFmt: (d) => `${d} Radar`,
    tone: 'useful',
  },
  {
    label: 'Match',
    tag: 'FORMAT',
    accent: '#a93226',
    noun: 'blunt matcher',
    action: 'pair people strictly by three honest dealbreakers',
    ui: 'focused card stack with instant compatibility match',
    titleFmt: (d) => `${d} Match`,
    tone: 'mixed',
  },
  {
    label: 'Panic Button',
    tag: 'FORMAT',
    accent: '#9e1c1c',
    noun: 'one-tap escape button',
    action: 'hit one giant button for an instant exit script or rescue plan',
    ui: 'single giant button built for one-handed use',
    titleFmt: (d) => `${d} Panic Button`,
    tone: 'mixed',
  },
  {
    label: 'Confessional',
    tag: 'FORMAT',
    accent: '#4a235a',
    noun: 'anonymous confessional',
    action: 'drop candid confessions while readers vote forgiven or unhinged',
    ui: 'dimly lit dropbox and live confession wall',
    titleFmt: (d) => `${d} Confessional`,
    tone: 'silly',
  },
  {
    label: 'Co-op',
    tag: 'FORMAT',
    accent: '#196f3d',
    noun: 'group-buy co-op',
    action: 'pool small contributions with neighbors to split bulk costs',
    ui: 'threshold progress tracker that unlocks at quorum',
    titleFmt: (d) => `${d} Co-op`,
    tone: 'useful',
  },
  {
    label: 'Escrow',
    tag: 'FORMAT',
    accent: '#2c3e50',
    noun: 'accountability vault',
    action: 'lock a deadline with real stakes that forfeit if you flake',
    ui: 'countdown vault with proof upload',
    titleFmt: (d) => `${d} Escrow`,
    tone: 'useful',
  },
  {
    label: 'Field Guide',
    tag: 'FORMAT',
    accent: '#5d4037',
    noun: 'crowdsourced field guide',
    action: 'catalog real-world sightings with rarity tiers and survival tips',
    ui: 'illustrated taxonomy with sighting cards',
    titleFmt: (d) => `Field Guide to ${d}`,
    tone: 'mixed',
  },
  {
    label: 'Audit',
    tag: 'FORMAT',
    accent: '#1b4f72',
    noun: 'transparency auditor',
    action: 'paste a bill or link to expose the real cost stripped of spin',
    ui: 'side-by-side fine-print & fee breakdown calculator',
    titleFmt: (d) => `${d} Audit`,
    tone: 'useful',
  },
  {
    label: 'Hotline',
    tag: 'FORMAT',
    accent: '#881337',
    noun: 'micro-advice hotline',
    action: 'drop one dilemma and get a single sharp reply from a volunteer',
    ui: 'live single-question queue paired with human responders',
    titleFmt: (d) => `${d} Hotline`,
    tone: 'mixed',
  },
  {
    label: 'Betting Pool',
    tag: 'FORMAT',
    accent: '#7d6608',
    noun: 'prediction market',
    action: 'wager fake points on hyper-mundane local outcomes',
    ui: 'live shifting odds cards and leaderboard',
    titleFmt: (d) => `${d} Odds`,
    tone: 'silly',
  },
  {
    label: 'Dead Drop',
    tag: 'FORMAT',
    accent: '#262626',
    noun: 'location-locked dropbox',
    action: 'leave hidden tips or warnings that only unlock on-site',
    ui: 'proximity-gated note feed pinned to coordinates',
    titleFmt: (d) => `${d} Dead Drop`,
    tone: 'mixed',
  },
  {
    label: 'Scoreboard',
    tag: 'FORMAT',
    accent: '#a04000',
    noun: 'public report card',
    action: 'boil messy reputations down to three ruthless A–F grades',
    ui: 'directory of blunt report cards with recent incidents',
    titleFmt: (d) => `${d} Scoreboard`,
    tone: 'useful',
  },
  {
    label: 'Time Capsule',
    tag: 'FORMAT',
    accent: '#34495e',
    noun: 'sealed time capsule',
    action: 'lock predictions or proof today and unseal them months later',
    ui: 'date-locked vault with public unseal countdowns',
    titleFmt: (d) => `${d} Capsule`,
    tone: 'mixed',
  },
  {
    label: 'Triage',
    tag: 'FORMAT',
    accent: '#145a32',
    noun: '3-click triage tool',
    action: 'answer three blunt prompts to get one calm next step fast',
    ui: 'three-step decision tree with instant action card',
    titleFmt: (d) => `${d} Triage`,
    tone: 'useful',
  },
  {
    label: 'Auction',
    tag: 'FORMAT',
    accent: '#7e5109',
    noun: 'reverse auction',
    action: 'make providers bid downward for the cleanest, fairest offer',
    ui: 'ticking downward bid board',
    titleFmt: (d) => `${d} Reverse Auction`,
    tone: 'useful',
  },
  {
    label: 'Alibi',
    tag: 'FORMAT',
    accent: '#5b2c6f',
    noun: 'cover-story builder',
    action: 'generate tailored, oddly plausible excuses with a realism slider',
    ui: 'deadpan dossier generator with tone controls',
    titleFmt: (d) => `${d} Alibi`,
    tone: 'silly',
  },
  {
    label: 'Shame Wall',
    tag: 'FORMAT',
    accent: '#922b21',
    noun: 'hall of infamy',
    action: 'nominate egregious offenses with screenshots for public notoriety',
    ui: 'chronological wall of offenses with outrage meters',
    titleFmt: (d) => `${d} Shame Wall`,
    tone: 'silly',
  },
  {
    label: 'Simulator',
    tag: 'FORMAT',
    accent: '#154360',
    noun: 'interactive simulator',
    action: 'tweak realistic sliders and watch what breaks first',
    ui: 'tactile slider sandbox with live ripple metrics',
    titleFmt: (d) => `${d} Simulator`,
    tone: 'useful',
  },
  {
    label: 'Dispatch',
    tag: 'FORMAT',
    accent: '#1d6f42',
    noun: 'local SOS ticker',
    action: 'broadcast quick local needs to whoever is three minutes away',
    ui: 'live neighborhood alert feed with one-tap claims',
    titleFmt: (d) => `${d} Dispatch`,
    tone: 'useful',
  },
  {
    label: 'Rumor Mill',
    tag: 'FORMAT',
    accent: '#6c2c2c',
    noun: 'rumor tracker',
    action: 'post local whispers and crowdsource confirmed vs. pure chaos',
    ui: 'corkboard feed with verified/unhinged stamps',
    titleFmt: (d) => `${d} Rumor Mill`,
    tone: 'silly',
  },
];

// REEL 2: Real-World Friction / Domain / Silliness
export const REEL_2_DOMAINS = [
  {
    label: 'Rent',
    tag: 'REAL WORLD',
    scope: 'sketchy landlords, kept deposits, and ignored repairs',
    tone: 'real',
  },
  {
    label: 'Food Waste',
    tag: 'REAL WORLD',
    scope: 'closing-time bakery extras and surplus neighborhood groceries',
    tone: 'real',
  },
  {
    label: 'Junk Fees',
    tag: 'REAL WORLD',
    scope: 'surprise checkout surcharges and fake convenience fees',
    tone: 'real',
  },
  {
    label: 'Loneliness',
    tag: 'REAL WORLD',
    scope: 'low-pressure adult hangouts without dating-app weirdness',
    tone: 'real',
  },
  {
    label: 'Burnout',
    tag: 'REAL WORLD',
    scope: 'overworked calendars and guilt-free recovery boundaries',
    tone: 'real',
  },
  {
    label: 'Transit',
    tag: 'REAL WORLD',
    scope: 'ghost buses, stalled trains, and real commuter ground truth',
    tone: 'real',
  },
  {
    label: 'Sidewalks',
    tag: 'REAL WORLD',
    scope: 'broken curb ramps, flooded crosswalks, and blocked bike lanes',
    tone: 'real',
  },
  {
    label: 'Subscriptions',
    tag: 'REAL WORLD',
    scope: 'forgotten recurring charges and dark-pattern cancel mazes',
    tone: 'real',
  },
  {
    label: 'Healthcare',
    tag: 'REAL WORLD',
    scope: 'opaque clinic pricing, surprise bills, and real wait times',
    tone: 'real',
  },
  {
    label: 'Privacy',
    tag: 'REAL WORLD',
    scope: 'creepy app tracking and unreadable 40-page terms of service',
    tone: 'real',
  },
  {
    label: 'Lost Pets',
    tag: 'REAL WORLD',
    scope: 'neighborhood pet sightings and coordinated block searches',
    tone: 'real',
  },
  {
    label: 'Repair',
    tag: 'REAL WORLD',
    scope: 'fixable broken appliances and neighborhood tool lending',
    tone: 'real',
  },
  {
    label: 'Roommates',
    tag: 'EVERYDAY',
    scope: 'unwashed pans, fridge crimes, and thermostat diplomacy',
    tone: 'everyday',
  },
  {
    label: 'Group Trips',
    tag: 'EVERYDAY',
    scope: 'endless group-chat polls and uneven vacation splits',
    tone: 'everyday',
  },
  {
    label: 'Meetings',
    tag: 'EVERYDAY',
    scope: 'bloated calendar invites that should have been an email',
    tone: 'everyday',
  },
  {
    label: 'Parking',
    tag: 'EVERYDAY',
    scope: 'riddle-like street signs and predatory tow zones',
    tone: 'everyday',
  },
  {
    label: 'Ghosting',
    tag: 'EVERYDAY',
    scope: 'vanishing recruiters and post-interview radio silence',
    tone: 'everyday',
  },
  {
    label: 'Small Talk',
    tag: 'EVERYDAY',
    scope: 'painful elevator silence and awkward mixer exits',
    tone: 'everyday',
  },
  {
    label: 'Tipping',
    tag: 'EVERYDAY',
    scope: 'swivel-tablet checkout guilt and unclear tip norms',
    tone: 'everyday',
  },
  {
    label: 'Leftovers',
    tag: 'EVERYDAY',
    scope: 'random 9pm fridge scraps before caving to delivery',
    tone: 'everyday',
  },
  {
    label: 'Sleep',
    tag: 'EVERYDAY',
    scope: '2am doomscrolling and broken bedtime promises',
    tone: 'everyday',
  },
  {
    label: 'Noise',
    tag: 'EVERYDAY',
    scope: '7am leaf blowers, loud blocks, and quiet study corners',
    tone: 'everyday',
  },
  {
    label: 'Local Ducks',
    tag: 'SILLY',
    scope: 'territorial park mallards running snack protection rackets',
    tone: 'absurd',
  },
  {
    label: 'Pigeons',
    tag: 'SILLY',
    scope: 'fearless urban pigeons staging bold french-fry heists',
    tone: 'absurd',
  },
  {
    label: 'Raccoons',
    tag: 'SILLY',
    scope: 'midnight trash-can engineers defeating animal-proof latches',
    tone: 'absurd',
  },
  {
    label: 'Houseplants',
    tag: 'SILLY',
    scope: 'dramatic indoor ferns wilting out of pure spite',
    tone: 'absurd',
  },
  {
    label: 'Ghosts',
    tag: 'SILLY',
    scope: 'suspiciously creaky apartments and 3am radiator mysteries',
    tone: 'absurd',
  },
  {
    label: 'Procrastination',
    tag: 'EVERYDAY',
    scope: 'elaborate task avoidance and last-minute panic starts',
    tone: 'everyday',
  },
];

// REEL 3: Hard Constraint / Curveball Twist
export const REEL_3_TWISTS = [
  {
    label: 'No Accounts',
    tag: 'TWIST',
    rule: 'Zero logins or profiles—open the page, act immediately, vanish.',
    tone: 'sharp',
  },
  {
    label: 'Expires Midnight',
    tag: 'TWIST',
    rule: 'Every post wipes clean at midnight so nothing sits stale.',
    tone: 'sharp',
  },
  {
    label: 'Hyper-Local',
    tag: 'TWIST',
    rule: 'Locked strictly to a 10-minute walking radius around you.',
    tone: 'sharp',
  },
  {
    label: 'With Receipts',
    tag: 'TWIST',
    rule: 'No claim can publish without a photo, screenshot, or timestamp.',
    tone: 'sharp',
  },
  {
    label: 'Under 60s',
    tag: 'TWIST',
    rule: 'Hard 60-second timer from landing on the page to getting an outcome.',
    tone: 'sharp',
  },
  {
    label: 'Tiny Stakes',
    tag: 'TWIST',
    rule: 'Backed by $1–$5 micro-stakes so nobody flakes.',
    tone: 'sharp',
  },
  {
    label: 'Brutally Honest',
    tag: 'TWIST',
    rule: 'Polite corporate phrasing is banned—blunt verdicts only.',
    tone: 'chaotic',
  },
  {
    label: 'Peer-Reviewed',
    tag: 'TWIST',
    rule: 'Nothing goes live until three random strangers sign off on it.',
    tone: 'mixed',
  },
  {
    label: 'Petty',
    tag: 'TWIST',
    rule: 'Engineered unapologetically for tiny, low-stakes grievances.',
    tone: 'chaotic',
  },
  {
    label: 'Voice Only',
    tag: 'TWIST',
    rule: 'No typing—just raw 15-second voice notes with instant transcripts.',
    tone: 'mixed',
  },
  {
    label: 'Offline-First',
    tag: 'TWIST',
    rule: 'Works with zero signal and exports a clean printable one-pager.',
    tone: 'sharp',
  },
  {
    label: 'No Algorithms',
    tag: 'TWIST',
    rule: 'Chronological or pure shuffle—zero engagement-bait ranking.',
    tone: 'sharp',
  },
  {
    label: 'Night Owls',
    tag: 'TWIST',
    rule: 'Only unlocks between 10 PM and 5 AM; sleeps all day.',
    tone: 'chaotic',
  },
  {
    label: 'For Introverts',
    tag: 'TWIST',
    rule: 'Zero phone calls, zero face-to-face haggling, zero small talk.',
    tone: 'sharp',
  },
  {
    label: 'Gamified',
    tag: 'TWIST',
    rule: 'Tracks streaks, absurd badges, and neighborhood leaderboards.',
    tone: 'mixed',
  },
  {
    label: 'Passive-Aggressive',
    tag: 'TWIST',
    rule: 'Auto-translates raw rage into impeccably polite printable notes.',
    tone: 'chaotic',
  },
  {
    label: 'Analog Vibe',
    tag: 'TWIST',
    rule: 'Styled like a 1970s municipal stamp form or thermal receipt.',
    tone: 'mixed',
  },
  {
    label: 'Give-to-Get',
    tag: 'TWIST',
    rule: 'You must contribute one fresh report before unlocking the feed.',
    tone: 'sharp',
  },
  {
    label: 'Zero Budget',
    tag: 'TWIST',
    rule: 'Built ruthlessly for $0 solutions and dodging paid subscriptions.',
    tone: 'sharp',
  },
  {
    label: 'Unhinged Mode',
    tag: 'TWIST',
    rule: 'Starts sensible, with an optional chaos slider for terrible advice.',
    tone: 'chaotic',
  },
  {
    label: 'By Strangers',
    tag: 'TWIST',
    rule: 'Pairs you anonymously with one random stranger for a 2-minute task.',
    tone: 'mixed',
  },
  {
    label: 'Public Citation',
    tag: 'TWIST',
    rule: 'Generates a shareable official citation card whenever standards fail.',
    tone: 'chaotic',
  },
  {
    label: 'Minimalist',
    tag: 'TWIST',
    rule: 'One screen, three controls max, zero clutter, loads instantly.',
    tone: 'sharp',
  },
  {
    label: 'For Ducks',
    tag: 'TWIST',
    rule: 'Translates every score into bread-crumb units and duck approval.',
    tone: 'chaotic',
  },
];

export function classifyIdea(r1, r2, r3) {
  let score = 0;
  if (r1.tone === 'useful') score += 2;
  else if (r1.tone === 'mixed') score += 1;

  if (r2.tone === 'real') score += 2;
  else if (r2.tone === 'everyday') score += 1;
  else score -= 1;

  if (r3.tone === 'sharp') score += 2;
  else if (r3.tone === 'mixed') score += 1;
  else score -= 1;

  if (score >= 5) return { label: 'ACTUALLY USEFUL', tier: 'useful' };
  if (score >= 3) return { label: 'ODDLY VIABLE', tier: 'viable' };
  if (score >= 1) return { label: 'CHAOTIC GOOD', tier: 'chaotic' };
  return { label: 'CERTIFIED SLOP', tier: 'slop' };
}

export function pickRandomFrom(list, excludeLabels = new Set()) {
  const pool = list.filter((item) => !excludeLabels.has(item.label));
  const source = pool.length > 0 ? pool : list;
  return source[Math.floor(Math.random() * source.length)];
}

// Concise, zero-filler synthesis (100% local)
export function synthesizeIdea(r1, r2, r3) {
  const verdict = classifyIdea(r1, r2, r3);
  const conceptName = r1.titleFmt(r2.label);
  const pitch = `A ${r1.noun} for ${r2.scope} — ${r1.action}.`;
  const twist = r3.rule;

  return {
    verdict,
    conceptName,
    comboLine: `${r1.label} — ${r2.label} — ${r3.label}`,
    pitch,
    twist,
  };
}

export function buildAgentPrompt(r1, r2, r3) {
  const idea = synthesizeIdea(r1, r2, r3);
  return `Build a high-craft interactive web app for "${idea.conceptName}" (${idea.comboLine}).

Concept: ${idea.pitch}
Constraint: ${idea.twist}
Core UI: ${r1.ui}
Tone: ${idea.verdict.label}

Seed with 6 realistic sample entries so the main flow works immediately on load.`;
}
