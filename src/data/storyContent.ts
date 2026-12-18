/**
 * ============================================================================
 *  CUSTOMIZE YOUR STORY HERE! (All Personal Placeholders Live In This File)
 * ============================================================================
 *  Swap out the placeholder values below with your real inside jokes, dates,
 *  photos, and character portraits. Any `imageUrl` / `portraitUrl` left as ""
 *  will automatically render a custom magical SVG illustration fallback!
 *
 *  Tip: Drop your real photos into `public/photos/` and set e.g.:
 *       photoUrl: "/photos/coffee-disaster.jpg"
 * ============================================================================
 */

export type HogwartsHouse = 'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin';
export type CharacterId = 'harry' | 'hermione' | 'snape';

// ----------------------------------------------------------------------------
// 1. CORE PLACEHOLDER VARIABLES (Edit these first!)
// ----------------------------------------------------------------------------
export const PLACEHOLDER_HER_NAME = 'Bestie'; // <-- REPLACE with her real name (e.g., "Aarohi")
export const PLACEHOLDER_HER_NICKNAME = 'Chief Chaos Officer'; // <-- REPLACE with your nickname for her
export const PLACEHOLDER_YOUR_NAME = 'Your Favorite Wizard'; // <-- REPLACE with your name
export const PLACEHOLDER_HER_HOUSE: HogwartsHouse = 'Ravenclaw'; // <-- REPLACE: 'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin'
export const PLACEHOLDER_MILES_APART = '2,400 miles'; // <-- REPLACE with your actual distance (e.g., "1,400 km" or "8 time zones")
export const PLACEHOLDER_FRIENDSHIP_YEARS = 'way too many years'; // <-- REPLACE with how long you've known each other

// ----------------------------------------------------------------------------
// 2. ENCHANTED ENTRANCE & HERO COPY
// ----------------------------------------------------------------------------
export const ENTRANCE_CONTENT = {
  owlPostTag: 'Owl Post • Ministry of Inside Jokes',
  addressedTo: `Strictly Confidential — For ${PLACEHOLDER_HER_NAME}'s Eyes Only`,
  sealLetter: PLACEHOLDER_HER_NAME.trim().charAt(0).toUpperCase() || 'W',
  sealHint: 'Tap the crimson wax seal to break the charm',
  warningHeadline: 'Warning:',
  warningMessage:
    'Warning: This site contains high levels of inside jokes, mild roasting, and magic.',
  warningSubtext: `(Side effects include spontaneous smiling, rolling your eyes at ${PLACEHOLDER_YOUR_NAME}, and sudden urges to send a voice note.)`,
  unlockButtonText: 'Alohomora',
};

export const HERO_CONTENT = {
  eyebrow: `An Enchanted Dossier • ${PLACEHOLDER_MILES_APART} Apart & Still Unhinged`,
  headline: 'Our Story, But Make It Magical',
  subtitle: `Proof that ${PLACEHOLDER_MILES_APART}, terrible Wi-Fi, and completely different schedules still cannot stop us from sharing one chaotic braincell.`,
  badgeLeft: `House: ${PLACEHOLDER_HER_HOUSE}`,
  badgeMiddle: `Distance: ${PLACEHOLDER_MILES_APART}`,
  badgeRight: 'Bond Status: Unbreakable (and Loud)',
  scrollPrompt: 'Scroll down to summon the Trio',
};

// ----------------------------------------------------------------------------
// 3. THE MAIN TRIO (Interactive Character Guides)
// ----------------------------------------------------------------------------
export interface TrioCharacter {
  id: CharacterId;
  name: string;
  titleBadge: string;
  themeColor: 'crimson' | 'gold' | 'emerald';
  /** <-- PLACEHOLDER: Drop a custom portrait image path/URL here, or leave "" for bespoke illustrated art */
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
    titleBadge: 'The Vibe • Our Chaos',
    themeColor: 'crimson',
    portraitUrl: '', // <-- PLACEHOLDER: e.g. "/photos/harry-portrait.png"
    frontQuote: '"Wait—whose idea was this, and why are we already committing to it?"',
    frontPrompt: 'Click to inspect our shared chaos',
    backHeadline: 'Zero Plans, Maximum Plot Twist',
    backBody: `If anyone ever asks how ${PLACEHOLDER_HER_NAME} and ${PLACEHOLDER_YOUR_NAME} ended up laughing at 1:47 AM over something nobody else on Earth would find funny—blaming a Confundus Charm is genuinely easier than explaining the actual lore.`,
    insideJokeExample:
      'PLACEHOLDER INSIDE JOKE: Replace this with your iconic "Wait, how did we even end up here?" story (like that spontaneous detour, weird midnight voice memo, or questionable group decision).',
    bonusQuotes: [
      '"10/10 would ignore every sensible warning and do it again with you."',
      '"We don\'t need a Felix Felicis potion—we survive purely on dumb luck and dramatic debriefs."',
      `"Honestly, ${PLACEHOLDER_MILES_APART} away and you STILL talk me into terrible ideas via text."`,
    ],
    extraButtonLabel: 'Summon Another Chaos Note',
  },
  {
    id: 'hermione',
    name: 'Hermione Granger',
    titleBadge: 'The Logic • Brainy Side',
    themeColor: 'gold',
    portraitUrl: '', // <-- PLACEHOLDER: e.g. "/photos/hermione-portrait.png"
    frontQuote: '"It\'s \'Levi-O-sa,\' not \'Levio-SA.\' Also, did you actually read my 4-paragraph text?"',
    frontPrompt: 'Click for a gentle intellectual roast',
    backHeadline: 'The Shared Braincell (When It Shows Up)',
    backBody: `Between the two of us, there is always one person over-researching, crafting color-coded life advice, and gently correcting the other's pronunciation—while the other nods like they definitely read the whole thing.`,
    insideJokeExample:
      'PLACEHOLDER BRAINY MOMENT: Replace with a time one of you gave elite life advice, went full perfectionist mode, or turned a 2-minute question into a Hogwarts library dissertation.',
    bonusQuotes: [
      '"Yes, I double-checked the time zones, the flight prices, AND three backup plans. You\'re welcome."',
      `"Technically, ${PLACEHOLDER_HER_NAME}, turning a quick catch-up call into a 3-hour TED Talk counts as academic research."`,
      '"Always the voice of reason... right up until somebody mentions snacks or drama."',
    ],
    extraButtonLabel: 'Run Another Braincell Audit',
  },
  {
    id: 'snape',
    name: 'Severus Snape',
    titleBadge: 'The Comedy • Roast Master',
    themeColor: 'emerald',
    portraitUrl: '', // <-- PLACEHOLDER: e.g. "/photos/snape-portrait.png"
    frontQuote: '"Turn to page 394... of your own ridiculous text history."',
    frontPrompt: 'Click at your own emotional risk',
    backHeadline: 'Head of Sarcasm & Disappointed Sidelook',
    backBody: `Obviously... your friendship is an ongoing potion-class hazard. Two people separated by ${PLACEHOLDER_MILES_APART}, yet somehow still capable of causing collective chaos with nothing more than a Wi-Fi connection and zero impulse control.`,
    insideJokeExample: `"10 points from ${PLACEHOLDER_HER_HOUSE} for saying 'I'll reply in 5 minutes' and vanishing for two business days. Obviously."`,
    bonusQuotes: [
      `"Five points from ${PLACEHOLDER_HER_HOUSE} for claiming 'I'm almost ready' while still wrapped in a towel."`,
      '"Obviously... neither of you could brew a simple sleeping draught, considering your sleep schedules."',
      `"Tell me, ${PLACEHOLDER_HER_NAME}, is overthinking a hereditary gift, or do you practice it daily?"`,
      '"Ten points awarded—grudgingly—for keeping this ridiculous friendship intact across time zones."',
    ],
    extraButtonLabel: 'Receive Another Snape Judgement',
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
    'Follow the enchanted footsteps across every chaotic milestone that brought us here.',
};

export const STORY_MILESTONES: MapMilestone[] = [
  {
    id: 'how-we-met',
    phaseLabel: 'Milestone I',
    title: 'How We Met',
    datePlaceholder: 'PLACEHOLDER DATE: e.g., Autumn 2019',
    locationPlaceholder: 'PLACEHOLDER SPOT: e.g., First Class / Mutual Chaos Circle',
    story: `REPLACE THIS WITH HOW YOU MET: Maybe it started with an awkward hello, sitting next to each other by accident, or realizing within ten minutes that you shared the exact same unhinged sense of humor.`,
    commentator: 'hermione',
    commentatorName: 'Hermione notes',
    commentary:
      '"Statistically improbable that two people with this much combined stubbornness clicked that fast, yet here we are."',
  },
  {
    id: 'funniest-incident',
    phaseLabel: 'Milestone II',
    title: 'The Funniest Incident',
    datePlaceholder: 'PLACEHOLDER DATE: e.g., The Infamous Tuesday',
    locationPlaceholder: 'PLACEHOLDER SPOT: e.g., That Café / The Group Chat',
    story: `REPLACE THIS WITH YOUR FUNNIEST INCIDENT: Insert the moment you both laughed so hard you forgot how oxygen works—the misunderstanding, bad pun, or accidental spectacle that still gets brought up weekly.`,
    commentator: 'snape',
    commentatorName: 'Snape judges',
    commentary: `"Pure, unadulterated cauldron explosion energy. Ten points from ${PLACEHOLDER_HER_HOUSE} for laughing instead of fixing the problem."`,
  },
  {
    id: 'biggest-chaos',
    phaseLabel: 'Milestone III',
    title: 'Biggest Chaos Moment',
    datePlaceholder: 'PLACEHOLDER DATE: e.g., 2:14 AM Incident',
    locationPlaceholder: 'PLACEHOLDER SPOT: e.g., Somewhere We Had No Business Being',
    story: `REPLACE THIS WITH YOUR BIGGEST CHAOS MOMENT: The spontaneous plan, the terrible navigation, the "trust me, it'll be fine" moment that turned into legendary lore.`,
    commentator: 'harry',
    commentatorName: 'Harry cheers',
    commentary:
      '"Honestly? Reminds me of flying a Ford Anglia into a Whomping Willow. Terrible judgment. Elite memories."',
  },
  {
    id: 'long-distance-era',
    phaseLabel: 'Milestone IV',
    title: 'The Long-Distance Era',
    datePlaceholder: `PLACEHOLDER ERA: ${PLACEHOLDER_MILES_APART} Apart`,
    locationPlaceholder: 'Across Time Zones & Owl Post',
    story: `Different cities, busy weeks, and ${PLACEHOLDER_MILES_APART} between us—yet somehow a 12-minute voice note, meme spam, and "you won't believe what just happened" texts still make it feel like zero distance at all.`,
    commentator: 'hermione',
    commentatorName: 'Hermione observes',
    commentary:
      '"Who needs Floo Powder when you have two-hour video calls and suspiciously accurate telepathy?"',
  },
  {
    id: 'whats-next',
    phaseLabel: 'Milestone V',
    title: "What's Next",
    datePlaceholder: 'Coming Soon (No Excuses)',
    locationPlaceholder: 'Reunion Tour • Destination: TBD',
    story: `REPLACE WITH FUTURE PLANS: Next reunion trip, overdue coffee catch-up, dramatic photo shoot, and finally causing mild public embarrassment in the same room again.`,
    commentator: 'snape',
    commentatorName: 'Snape sighs',
    commentary:
      '"I dread the day you two occupy the same postal code again. Until then... keep smiling, I suppose."',
  },
];

// ----------------------------------------------------------------------------
// 5. MEMORY CARDS (Floating Polaroids with Comedy Notes)
// ----------------------------------------------------------------------------
export type PolaroidScene = 'coffee' | 'late-night' | 'selfie' | 'chaos-trip' | 'voice-note';

export interface PolaroidMemory {
  id: string;
  title: string;
  dateTag: string;
  /** <-- PLACEHOLDER: Set e.g. "/photos/memory-1.jpg", or leave "" for custom themed Polaroid art */
  photoUrl: string;
  sceneType: PolaroidScene;
  frontCaption: string;
  backStory: string;
  snapeStamp: string;
  tiltDeg: number;
}

export const POLAROID_SECTION_HEADER = {
  eyebrow: 'Enchanted Memory Jar',
  title: 'Polaroids That Definitely Need Context',
  subtitle: 'Hover for a little tilt. Tap any card to flip it over for the unfiltered truth.',
};

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'pol-1',
    title: 'Exhibit A: Zero Regrets',
    dateTag: 'PLACEHOLDER DATE #1',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "/photos/mem-1.jpg"
    sceneType: 'coffee',
    frontCaption: 'Proof we cannot be trusted with caffeine & free will.',
    backStory: `PLACEHOLDER MEMORY #1: Replace this with the story behind your favorite chaotic hangout or coffee/food adventure!`,
    snapeStamp: 'Snape: "Utterly caffeinated nonsense."',
    tiltDeg: -3,
  },
  {
    id: 'pol-2',
    title: 'The 1:30 AM Podcast',
    dateTag: 'PLACEHOLDER DATE #2',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "/photos/mem-2.jpg"
    sceneType: 'voice-note',
    frontCaption: '"Quick 2-minute update" (47 minutes later...)',
    backStory: `PLACEHOLDER MEMORY #2: Replace with your best long-distance voice note or late-night FaceTime saga that solved zero real problems.`,
    snapeStamp: 'Snape: "Do neither of you own clocks?"',
    tiltDeg: 2.5,
  },
  {
    id: 'pol-3',
    title: 'Photographic Evidence',
    dateTag: 'PLACEHOLDER DATE #3',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "/photos/mem-3.jpg"
    sceneType: 'selfie',
    frontCaption: 'Looking normal right before saying something deeply weird.',
    backStory: `PLACEHOLDER MEMORY #3: Drop in the real lore behind your favorite goofy selfie or blurry photo together!`,
    snapeStamp: 'Snape: "Suspiciously cheerful."',
    tiltDeg: -2,
  },
  {
    id: 'pol-4',
    title: 'The Plot Twist Detour',
    dateTag: 'PLACEHOLDER DATE #4',
    photoUrl: '', // <-- PLACEHOLDER: e.g. "/photos/mem-4.jpg"
    sceneType: 'chaos-trip',
    frontCaption: '"Trust me, I know a shortcut." — Famous last words.',
    backStory: `PLACEHOLDER MEMORY #4: Replace with a wrong turn, travel mishap, or spontaneous plan that somehow made the day 10x better.`,
    snapeStamp: `Snape: "-15 points from ${PLACEHOLDER_HER_HOUSE}."`,
    tiltDeg: 3.5,
  },
];

// ----------------------------------------------------------------------------
// 6. HER MAGICAL PROFILE CARD (Collector Card With Roast & Love)
// ----------------------------------------------------------------------------
export interface MagicalProfile {
  cardEdition: string;
  name: string;
  subtitle: string;
  house: HogwartsHouse;
  /** <-- PLACEHOLDER: Drop her real portrait photo URL here, or leave "" for custom witch crest art */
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
  cardEdition: 'Chocolate Frog Card • Limited Chaos Edition',
  name: PLACEHOLDER_HER_NAME,
  subtitle: `${PLACEHOLDER_HER_NICKNAME} • Certified Legend`,
  house: PLACEHOLDER_HER_HOUSE,
  portraitUrl: '', // <-- PLACEHOLDER: e.g. "/photos/her-profile.jpg"
  patronus: 'An Iced-Coffee-Powered Otter', // <-- PLACEHOLDER: Replace with a funny Patronus for her!
  patronusNote: 'Small, dangerously cute, and refuses to sink even in chaotic waters.',
  wand: '11¾ inches, Willow & Sparkly Sarcasm Core', // <-- PLACEHOLDER: Customize her wand!
  wandNote: 'Surprisingly flexible, occasionally dramatic, deadly when delivering one-liners.',
  housePoints: `999 pts (Down 20 after Snape saw the screen-time report)`,
  magicalStrengths: [
    'Turns an ordinary bad day into a comedy special within five minutes',
    'Unmatched loyalty—shows up even from miles and time zones away',
    'Elite taste in memes, stories, and emotional pep talks',
    'Somehow balances main-character brilliance with effortless warmth',
  ],
  hilariousWeaknesses: [
    'Claims "I\'m going to sleep early tonight" (historically false)',
    'One minor inconvenience away from starting a new hyper-fixation',
    'Replies mentally, forgets to press send for 6 hours, then sends 9 texts in a row',
    'Completely defenseless against good snacks and dramatic gossip',
  ],
};

// ----------------------------------------------------------------------------
// 7. CLOSING LETTER & "MISCHIEF MANAGED" FOOTER
// ----------------------------------------------------------------------------
export const CLOSING_LETTER = {
  salutation: `Dear ${PLACEHOLDER_HER_NAME},`,
  paragraphs: [
    `Okay, brief pause from the roasting: no matter how many miles sit on a map between us, having you in my corner is honestly one of my favorite things in life.`,
    `Thanks for ${PLACEHOLDER_FRIENDSHIP_YEARS} of ridiculous inside jokes, honest talks, zero-judgment chaos, and always knowing how to make things lighter just by existing.`,
    `Whenever long distance gets annoying or a week feels too loud, come back here, flip a Polaroid, and remember you've always got a co-conspirator cheering for you.`,
  ],
  signOff: 'Always up to no good with you,',
  signature: PLACEHOLDER_YOUR_NAME,
  mischiefButtonText: 'Mischief Managed',
  snapeFinalPopupTitle: 'Final Verdict from the Potions Master',
  snapeFinalQuote:
    '"Dismissed. Now go smile. (And yes, your friendship somehow earned full marks—do not let it go to your head.)"',
  reopenButtonText: 'I Solemnly Swear... (Reopen Map)',
};
