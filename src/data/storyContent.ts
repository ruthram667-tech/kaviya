/**
 * ============================================================================
 *  CUSTOMIZE YOUR BIRTHDAY GIFT HERE! (All Placeholders Live In This File)
 * ============================================================================
 *  1. Replace the `PLACEHOLDER_*` variables below with her name, age/date,
 *     your name, House, and distance.
 *  2. Drop the real character portraits into `public/images/`:
 *       - public/images/harry.png
 *       - public/images/hermione.png
 *       - public/images/snape.png
 *     (Already wired as `./images/harry.png`, `./images/hermione.png`, `./images/snape.png`!)
 *     If any file hasn't been added yet, an illustrated portrait shows cleanly as a fallback.
 *  3. Swap the story milestones and Polaroid inside jokes with your real memories!
 * ============================================================================
 */

export type HogwartsHouse = 'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin';
export type CharacterId = 'harry' | 'hermione' | 'snape';

// ----------------------------------------------------------------------------
// 1. CORE BIRTHDAY PLACEHOLDER VARIABLES (Edit these first!)
// ----------------------------------------------------------------------------
export const PLACEHOLDER_HER_NAME = '[Her Name]'; // <-- REPLACE with her real name (e.g., "Ananya")
export const PLACEHOLDER_HER_NICKNAME = 'Chief Birthday Chaos Officer'; // <-- REPLACE with your nickname for her
export const PLACEHOLDER_BIRTHDAY_AGE = 'Level [Age]'; // <-- REPLACE with her birthday age (e.g., "Level 23" or "23rd Orbit")
export const PLACEHOLDER_BIRTHDAY_DATE = '[Birthday Date]'; // <-- REPLACE with her birthday date (e.g., "December 18")
export const PLACEHOLDER_YOUR_NAME = '[Your Name]'; // <-- REPLACE with your name
export const PLACEHOLDER_HER_HOUSE: HogwartsHouse = 'Ravenclaw'; // <-- REPLACE: 'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin'
export const PLACEHOLDER_MILES_APART = '2,400 miles'; // <-- REPLACE with the real distance between you two!
export const PLACEHOLDER_FRIENDSHIP_YEARS = 'way too many years'; // <-- REPLACE with how long you've been friends

// ----------------------------------------------------------------------------
// 2. ENCHANTED ENTRANCE & BIRTHDAY HERO COPY
// ----------------------------------------------------------------------------
export const ENTRANCE_CONTENT = {
  owlPostTag: 'Urgent Birthday Owl Post',
  addressedTo: `Strictly Confidential — For ${PLACEHOLDER_HER_NAME}'s Birthday Eyes Only`,
  sealLetter:
    PLACEHOLDER_HER_NAME.startsWith('[')
      ? 'B'
      : PLACEHOLDER_HER_NAME.trim().charAt(0).toUpperCase() || 'B',
  sealHint: 'Tap the crimson wax seal to break the charm',
  warningHeadline: 'Owl Post Alert!',
  warningMessage:
    'Owl Post Alert: Someone just got a year older (and slightly wiser... maybe).',
  warningSubtext: `Warning: Contains inside jokes, mild birthday roasting from Severus Snape, and highly questionable nostalgia from ${PLACEHOLDER_YOUR_NAME}.`,
  unlockButtonText: 'Alohomora',
};

export const HERO_CONTENT = {
  eyebrow: `Birthday Edition • ${PLACEHOLDER_BIRTHDAY_DATE} • ${PLACEHOLDER_MILES_APART} Apart`,
  headline: `Happy Birthday, ${PLACEHOLDER_HER_NAME}!`,
  subtitle: `Congrats on surviving another trip around the sun—and somehow still putting up with me from ${PLACEHOLDER_MILES_APART} away.`,
  badgeLeft: `${PLACEHOLDER_BIRTHDAY_AGE} Unlocked`,
  badgeMiddle: `House: ${PLACEHOLDER_HER_HOUSE}`,
  badgeRight: `Distance: ${PLACEHOLDER_MILES_APART} (Still Loud)`,
  scrollPrompt: 'Scroll down to meet the Birthday Squad',
};

// ----------------------------------------------------------------------------
// 3. THE BIRTHDAY SQUAD (Real Images + 3D Flip Comedy Commentary)
// ----------------------------------------------------------------------------
export interface TrioCharacter {
  id: CharacterId;
  name: string;
  titleBadge: string;
  themeColor: 'crimson' | 'gold' | 'emerald';
  /** Local image inside public/images/ (renders with object-cover object-top) */
  portraitUrl: string;
  frontQuote: string;
  frontPrompt: string;
  backHeadline: string;
  backBody: string;
  insideJokeExample: string;
  bonusQuotes: string[];
  extraButtonLabel: string;
}

export const TRIO_CHARACTERS: TrioCharacter[] = [
  {
    id: 'harry',
    name: 'Harry Potter',
    titleBadge: 'The Vibe • Birthday Chaos',
    themeColor: 'crimson',
    portraitUrl: './images/harry.png',
    frontQuote: '"Happy Birthday! Whose questionable idea are we celebrating today?"',
    frontPrompt: 'Click to flip for Harry\'s birthday wish',
    backHeadline: 'Here’s To Another Year of Plot Twists',
    backBody: `Happy Birthday, ${PLACEHOLDER_HER_NAME}! Here is to the chaotic, adventurous side of our friendship—the late-night dumb ideas, spontaneous voice notes, and wishing you a year packed with pure fun (and slightly fewer "how did we even end up in this mess?" moments).`,
    insideJokeExample:
      'PLACEHOLDER INSIDE JOKE: Replace with your favorite chaotic "Wait, how did we end up here?" adventure or midnight plan together!',
    bonusQuotes: [
      '"Honestly, if our friendship had a Marauder\'s Map dot, it would constantly be moving somewhere suspicious."',
      '"Wishing you zero Dementors, maximum snacks, and at least three elite impulsive decisions this year."',
      `"Even ${PLACEHOLDER_MILES_APART} apart, you still manage to enable terrible ideas over text. Legend behavior."`,
    ],
    extraButtonLabel: 'More Birthday Chaos',
  },
  {
    id: 'hermione',
    name: 'Hermione Granger',
    titleBadge: 'The Logic • Brains of the Operation',
    themeColor: 'gold',
    portraitUrl: './images/hermione.png',
    frontQuote: '"Happy Birthday! Yes, I already scheduled your cake and three backup plans."',
    frontPrompt: 'Click to flip for Hermione\'s note',
    backHeadline: 'Certified Smartest Person In The Chat',
    backBody: `Happy Birthday to the organized, brilliant half of this friendship! Thank you for being the brains of the operation, writing elite multi-paragraph advice texts, and gently correcting the rest of us with that "it's Levi-O-sa, not Levio-SA" energy.`,
    insideJokeExample:
      'PLACEHOLDER BRAINY MOMENT: Replace with a time she saved the day with actual common sense, over-planned a hangout, or dropped a 10/10 pep talk.',
    bonusQuotes: [
      '"According to my calculations, turning a 5-minute birthday call into a 2-hour debrief is strictly mandatory."',
      '"May your coffee stay iced, your calendar stay kind, and your friends actually read your long texts."',
      '"Always the sensible icon... right until someone brings up desserts or petty gossip."',
    ],
    extraButtonLabel: 'Another Brainy Birthday Note',
  },
  {
    id: 'snape',
    name: 'Severus Snape',
    titleBadge: 'The Comedy • Birthday Roast Master',
    themeColor: 'emerald',
    portraitUrl: './images/snape.png',
    frontQuote: '"Turn to page 394... of your rapidly increasing age."',
    frontPrompt: 'Click for Snape\'s reluctant birthday verdict',
    backHeadline: 'An Unenthusiastic Birthday Address',
    backBody: `"Another year older... Obviously. 10 points from ${PLACEHOLDER_HER_HOUSE} for growing up so fast. Now go eat your cake." Honestly, surviving ${PLACEHOLDER_FRIENDSHIP_YEARS} of this chaotic friendship from ${PLACEHOLDER_MILES_APART} away is nothing short of a miraculous potion accident.`,
    insideJokeExample: `"Five additional points from ${PLACEHOLDER_HER_HOUSE} for claiming 'I'll reply in 5 minutes' and replying three days later. Obviously."`,
    bonusQuotes: [
      '"I expect at least two slices of birthday cake as compensation for reading your unhinged group chat."',
      `"Tell me, ${PLACEHOLDER_HER_NAME}, do you plan to sleep at a normal hour this year, or shall I brew a Sleeping Draught?"`,
      `"10 points from ${PLACEHOLDER_HER_HOUSE} for pretending you don't love receiving overly dramatic birthday websites."`,
      '"...Fine. Happy Birthday. Do not make me say it twice."',
    ],
    extraButtonLabel: 'Receive Another Snape Roast',
  },
];

// ----------------------------------------------------------------------------
// 4. THE MARAUDER'S MAP OF US (Story Timeline Milestones)
// ----------------------------------------------------------------------------
export interface MapMilestone {
  id: string;
  phaseLabel: string;
  title: string;
  datePlaceholder: string;
  locationPlaceholder: string;
  story: string;
  commentator: CharacterId;
  commentatorName: string;
  commentary: string;
}

export const MARAUDERS_MAP_HEADER = {
  motto: 'I Solemnly Swear That We Are Up To No Good',
  title: "The Marauder's Map of Us",
  subtitle:
    'Follow the enchanted footsteps across the chaotic milestones that brought us to your birthday.',
};

export const STORY_MILESTONES: MapMilestone[] = [
  {
    id: 'how-we-met',
    phaseLabel: 'Milestone I',
    title: 'How We Met',
    datePlaceholder: 'PLACEHOLDER DATE: e.g., Autumn 2020',
    locationPlaceholder: 'PLACEHOLDER SPOT: e.g., First Day / Shared Disaster',
    story: `REPLACE WITH HOW YOU MET: Maybe it started with a random comment, sitting near each other, or realizing within five minutes that you shared the exact same unhinged sense of humor.`,
    commentator: 'hermione',
    commentatorName: 'Hermione notes',
    commentary:
      '"Statistically improbable that two people with this much combined stubbornness clicked instantly, yet here we are."',
  },
  {
    id: 'funniest-incident',
    phaseLabel: 'Milestone II',
    title: 'The Funniest Incident',
    datePlaceholder: 'PLACEHOLDER DATE: e.g., That Infamous Evening',
    locationPlaceholder: 'PLACEHOLDER SPOT: e.g., That Café / Voice Call',
    story: `REPLACE WITH YOUR FUNNIEST INCIDENT: Add the story where you laughed so hard nobody could breathe—the inside joke that still breaks you both instantly.`,
    commentator: 'snape',
    commentatorName: 'Snape judges',
    commentary: `"Pure cauldron-explosion behavior. Ten points from ${PLACEHOLDER_HER_HOUSE} for laughing instead of acting normal."`,
  },
  {
    id: 'biggest-chaos',
    phaseLabel: 'Milestone III',
    title: 'Biggest Chaos Moment',
    datePlaceholder: 'PLACEHOLDER DATE: e.g., 1:47 AM Plot Twist',
    locationPlaceholder: 'PLACEHOLDER SPOT: e.g., Somewhere Questionable',
    story: `REPLACE WITH YOUR BIGGEST CHAOS MOMENT: The "trust me, it'll be hilarious" decision, terrible navigation, or chaotic detour that became permanent friendship lore.`,
    commentator: 'harry',
    commentatorName: 'Harry cheers',
    commentary:
      '"Honestly? Reminds me of flying a car into a Whomping Willow. Awful planning. Elite birthday memories."',
  },
  {
    id: 'long-distance-era',
    phaseLabel: 'Milestone IV',
    title: 'The Long-Distance Era',
    datePlaceholder: `${PLACEHOLDER_MILES_APART} Apart`,
    locationPlaceholder: 'Across Time Zones & Owl Post',
    story: `Different cities, busy schedules, and ${PLACEHOLDER_MILES_APART} on the map—yet one unhinged voice note, meme dump, or late-night catch-up call still deletes the distance instantly.`,
    commentator: 'hermione',
    commentatorName: 'Hermione observes',
    commentary:
      '"Who needs Floo Powder when you have long voice notes and suspiciously accurate best-friend telepathy?"',
  },
  {
    id: 'whats-next',
    phaseLabel: 'Milestone V',
    title: "What's Next (Birthday Year Edition)",
    datePlaceholder: `${PLACEHOLDER_BIRTHDAY_DATE} & Beyond`,
    locationPlaceholder: 'Next Reunion • Cake Mandatory',
    story: `REPLACE WITH NEXT PLANS: An overdue reunion trip, excessive birthday cake, way too many photos, and finally causing harmless public embarrassment in the same zip code again.`,
    commentator: 'snape',
    commentatorName: 'Snape sighs',
    commentary:
      '"I dread the day you two share a room again. Until then... have a genuinely happy birthday, I suppose."',
  },
];

// ----------------------------------------------------------------------------
// 5. MEMORY POLAROIDS (Floating Inside Jokes)
// ----------------------------------------------------------------------------
export type PolaroidScene = 'coffee' | 'late-night' | 'selfie' | 'chaos-trip' | 'voice-note';

export interface PolaroidMemory {
  id: string;
  title: string;
  dateTag: string;
  /** <-- PLACEHOLDER: Set e.g. "./images/memory-1.jpg", or leave "" for custom themed Polaroid art */
  photoUrl: string;
  sceneType: PolaroidScene;
  frontCaption: string;
  backStory: string;
  snapeStamp: string;
  tiltDeg: number;
}

export const POLAROID_SECTION_HEADER = {
  eyebrow: 'Enchanted Birthday Pensieve',
  title: 'Polaroids That Definitely Need Context',
  subtitle: 'Hover for a tilt. Tap any card to flip it over for the unfiltered inside joke.',
};

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'pol-1',
    title: 'Exhibit A: Zero Regrets',
    dateTag: 'PLACEHOLDER MEMORY #1',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "./images/mem-1.jpg"
    sceneType: 'coffee',
    frontCaption: 'Proof we cannot be trusted with caffeine & birthday cake.',
    backStory: `PLACEHOLDER INSIDE JOKE #1: Replace this with the funny story behind your favorite hangout, snack mission, or coffee disaster!`,
    snapeStamp: 'Snape: "Utterly caffeinated nonsense."',
    tiltDeg: -3,
  },
  {
    id: 'pol-2',
    title: 'The 1:30 AM Podcast',
    dateTag: 'PLACEHOLDER MEMORY #2',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "./images/mem-2.jpg"
    sceneType: 'voice-note',
    frontCaption: '"Quick 2-minute update" (47 minutes later...)',
    backStory: `PLACEHOLDER INSIDE JOKE #2: Replace with your funniest long-distance voice note or late-night call saga.`,
    snapeStamp: 'Snape: "Do neither of you own clocks?"',
    tiltDeg: 2.5,
  },
  {
    id: 'pol-3',
    title: 'Photographic Evidence',
    dateTag: 'PLACEHOLDER MEMORY #3',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "./images/mem-3.jpg"
    sceneType: 'selfie',
    frontCaption: 'Looking normal right before saying something deeply weird.',
    backStory: `PLACEHOLDER INSIDE JOKE #3: Drop in the real lore behind your favorite goofy photo or chaotic selfie!`,
    snapeStamp: 'Snape: "Suspiciously cheerful."',
    tiltDeg: -2,
  },
  {
    id: 'pol-4',
    title: 'The Plot Twist Detour',
    dateTag: 'PLACEHOLDER MEMORY #4',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "./images/mem-4.jpg"
    sceneType: 'chaos-trip',
    frontCaption: '"Trust me, I know a shortcut." — Famous last words.',
    backStory: `PLACEHOLDER INSIDE JOKE #4: Replace with a wrong turn, travel mishap, or spontaneous plan that turned iconic.`,
    snapeStamp: `Snape: "-15 points from ${PLACEHOLDER_HER_HOUSE}."`,
    tiltDeg: 3.5,
  },
];

// ----------------------------------------------------------------------------
// 6. HER MAGICAL BIRTHDAY CARD (Collector Profile With Roast & Love)
// ----------------------------------------------------------------------------
export interface MagicalProfile {
  cardEdition: string;
  name: string;
  subtitle: string;
  house: HogwartsHouse;
  /** <-- PLACEHOLDER: Set e.g. "./images/her-profile.jpg", or leave "" for custom witch crest art */
  portraitUrl: string;
  patronus: string;
  patronusNote: string;
  wand: string;
  wandNote: string;
  housePoints: string;
  magicalStrengths: string[];
  hilariousWeaknesses: string[];
}

export const HER_MAGICAL_PROFILE: MagicalProfile = {
  cardEdition: `Chocolate Frog Card • ${PLACEHOLDER_BIRTHDAY_AGE} Birthday Edition`,
  name: PLACEHOLDER_HER_NAME,
  subtitle: `${PLACEHOLDER_HER_NICKNAME} • ${PLACEHOLDER_BIRTHDAY_DATE}`,
  house: PLACEHOLDER_HER_HOUSE,
  portraitUrl: '', // <-- PLACEHOLDER: e.g. "./images/her-profile.jpg"
  patronus: 'An Iced-Coffee-Powered Otter', // <-- PLACEHOLDER: Customize her Patronus!
  patronusNote: 'Small, dangerously cute, and refuses to sink even in chaotic waters.',
  wand: '11¾ inches, Willow & Sparkly Sarcasm Core', // <-- PLACEHOLDER: Customize her wand!
  wandNote: 'Surprisingly flexible, occasionally dramatic, unstoppable on her birthday.',
  housePoints: `1,000 pts (Down 10 after Snape heard her birthday cake plans)`,
  magicalStrengths: [
    'Turns an ordinary bad day into a comedy special within five minutes',
    'Shows up for her people with elite loyalty—even across time zones',
    'Unmatched taste in memes, stories, and honest pep talks',
    'Balances sharp brilliance with effortless warmth',
  ],
  hilariousWeaknesses: [
    'Claims "I\'m going to sleep early tonight" (statistically untrue)',
    'One minor inconvenience away from starting a new hyper-fixation',
    'Replies mentally, forgets to hit send for 5 hours, then sends 9 texts at once',
    'Zero resistance against good birthday dessert and dramatic gossip',
  ],
};

// ----------------------------------------------------------------------------
// 7. SHORT & SWEET BIRTHDAY LETTER & "MISCHIEF MANAGED" FOOTER
// ----------------------------------------------------------------------------
export const CLOSING_LETTER = {
  eyebrow: 'A Short & Sweet Birthday Owl',
  salutation: `Happy Birthday, ${PLACEHOLDER_HER_NAME}!`,
  paragraphs: [
    `Okay, brief pause from the roasting: no matter how many miles sit on a map between us, having you as a friend is genuinely one of my favorite things.`,
    `Thanks for ${PLACEHOLDER_FRIENDSHIP_YEARS} of ridiculous inside jokes, honest late-night talks, zero-judgment chaos, and making life noticeably lighter just by being in it.`,
    `I hope this new year brings you easy mornings, big laughs, good cake, and every good thing you deserve—until I can celebrate with you in person properly.`,
  ],
  signOff: 'Always up to no good with you,',
  signature: PLACEHOLDER_YOUR_NAME,
  mischiefButtonText: 'Mischief Managed',
  snapeFinalPopupTitle: 'Final Birthday Verdict from the Potions Master',
  snapeFinalQuote:
    '"Dismissed. Now go eat an irresponsible amount of birthday cake and smile. (And yes—your friendship earns full marks. Do not let it go to your head.)"',
  reopenButtonText: 'I Solemnly Swear... (Reopen Map)',
};
