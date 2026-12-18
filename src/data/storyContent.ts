/**
 * ============================================================================
 *  KAVIYA'S BIRTHDAY GIFT CONFIG — 2,190 DAYS OF UNSPOKEN BOND
 * ============================================================================
 *  Real images live in `public/images/`:
 *   - ./images/harry.png
 *   - ./images/hermione.png
 *   - ./images/snape.png
 *   - ./images/hogwarts.jpg
 * ============================================================================
 */

export type HogwartsHouse = 'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin';
export type CharacterId = 'harry' | 'hermione' | 'snape';

export const HER_NAME = 'Kaviya';
export const HER_NICKNAME = 'Six-Year Lore Legend';
export const YOUR_NAME = 'Your Favorite Overthinker'; // <-- Optional: swap with your name if you'd like!
export const HER_HOUSE: HogwartsHouse = 'Ravenclaw'; // <-- Feel free to switch House anytime!

// ----------------------------------------------------------------------------
// 1. ENCHANTED ENTRANCE (WAX SEAL REVEAL)
// ----------------------------------------------------------------------------
export const ENTRANCE_CONTENT = {
  owlPostTag: 'Urgent Birthday Owl Post • Kaviya Edition',
  addressedTo: `Strictly Confidential — For ${HER_NAME}'s Eyes Only`,
  sealLetter: 'K',
  sealHint: 'Tap the crimson wax seal to break the charm',
  warningHeadline: 'Owl Post Alert!',
  warningMessage:
    'Owl Post Alert: 2,190 days of lore unlocked for your birthday.',
  warningSubtext:
    '(Side effects include flashbacks to 9th-grade benches, 4:00 AM overthinking, and mild roasting from Severus Snape.)',
  unlockButtonText: 'Alohomora',
};

// ----------------------------------------------------------------------------
// 2. HERO SECTION (HAPPY BIRTHDAY BANNER)
// ----------------------------------------------------------------------------
export const HERO_CONTENT = {
  eyebrow: `For ${HER_NAME} • 2,190 Days of Unspoken Bond`,
  headline: 'Happy Birthday! (2,190 Days & Still Surviving Me)',
  subtitle: 'From 9th-grade benches to long-distance chaos—still going strong.',
  badgeLeft: '2,190 Days of Lore',
  badgeMiddle: '730 In-Person Days',
  badgeRight: 'Status: Unblocked & Unbroken',
  scrollPrompt: 'Scroll down for the Birthday Trio',
};

// ----------------------------------------------------------------------------
// 3. THE BIRTHDAY TRIO (Real Images + 3D Flip Cards)
// ----------------------------------------------------------------------------
export interface TrioCharacter {
  id: CharacterId;
  name: string;
  titleBadge: string;
  themeColor: 'crimson' | 'gold' | 'emerald';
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
    titleBadge: 'The Vibe • Peak Chaos',
    themeColor: 'crimson',
    portraitUrl: './images/harry.png',
    frontQuote: '"4:00 AM panic-cancel? Bold move. Happy birthday, Kaviya!"',
    frontPrompt: 'Click to flip for Harry\'s chaotic recap',
    backHeadline: 'Zero Chill, All Plot Twist',
    backBody:
      '4:00 AM Instagram panic-cancel? Bold move. Recruiting every friend\'s phone for one Google Form? Peak Gryffindor chaos. Happy birthday!',
    insideJokeExample:
      'Somehow turning one casual "Hi" and a group-sourced form into six whole years of comedy, late-night calls, and zero dull moments.',
    bonusQuotes: [
      '"Honestly, cancelling a follow request at 4:00 AM only to get an instant comeback is main-character luck."',
      '"Who needs a Marauder\'s Map when you have ten friends\' phones filling out one Google Form?"',
      '"Wishing you a birthday with maximum laughter and zero 4 AM panic decisions!"',
    ],
    extraButtonLabel: 'Summon Another Chaos Fact',
  },
  {
    id: 'hermione',
    name: 'Hermione Granger',
    titleBadge: 'The Logic • School Topper',
    themeColor: 'gold',
    portraitUrl: './images/hermione.png',
    frontQuote: '"School topper energy & Truth or Dare cross-examinations. Happy birthday!"',
    frontPrompt: 'Click to flip for Hermione\'s verdict',
    backHeadline: 'The Brains of This Entire Operation',
    backBody:
      'School topper energy, strict study reminders, and Truth or Dare cross-examinations. Honestly, you\'re the brains of this entire operation.',
    insideJokeExample:
      'From dominating May board/school results to converting an early-bedtime 10 PM sleeper into a certified 1 AM owl—impressive time management.',
    bonusQuotes: [
      '"Truth or Dare under your interrogation basically counts as a Wizengamot trial."',
      '"Obviously Kaviya had topper marks—half the school was asking around for them in May."',
      '"Happy birthday to the only person keeping common sense alive across six years of lore."',
    ],
    extraButtonLabel: 'Run Another Topper Audit',
  },
  {
    id: 'snape',
    name: 'Severus Snape',
    titleBadge: 'The Comedy • Roast Master',
    themeColor: 'emerald',
    portraitUrl: './images/snape.png',
    frontQuote: '"School first... obviously. Now turn to page 394 of your birthday."',
    frontPrompt: 'Click for Snape\'s reluctant birthday wish',
    backHeadline: 'An Unamused 2,190-Day Review',
    backBody:
      'School first... obviously. Surviving my stories for 2,190 days? Marginally impressive. Ten points for not blocking me. Eat your cake.',
    insideJokeExample:
      'Six years of dramatic pauses, famously minimal birthday texts, Diwali patch-ups, and random stories posted solely to trigger "Yaar antha ponnu?"—exhausting.',
    bonusQuotes: [
      '"Ten points awarded—grudgingly—for turning a minimal birthday text into permanent inside comedy."',
      '"Another year older, Kaviya. Do try to go to sleep before 1 AM at least once this year."',
      '"Posting random stories just to hear \'Yaar antha ponnu?\'... shameless. Eat your cake anyway."',
    ],
    extraButtonLabel: 'Receive Another Snape Roast',
  },
];

// ----------------------------------------------------------------------------
// 4. THE MARAUDER'S MAP OF US (6 Milestones)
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
    '2,190 days, 730 in-person days, and six milestones of bench stares, plot twists, and Diwali resets.',
};

export const STORY_MILESTONES: MapMilestone[] = [
  {
    id: 'bench-lore',
    phaseLabel: 'Chapter I',
    title: '9th Grade (Bench Lore)',
    datePlaceholder: 'The Origin Era',
    locationPlaceholder: 'Left 3rd Bench ↔ Right 4th Bench',
    story:
      'Left 3rd bench to right 4th bench—quietly staring at the board before anyone knew the plot.',
    commentator: 'hermione',
    commentatorName: 'Hermione notes',
    commentary:
      '"Technically sitting two rows apart looking studious, while the actual six-year storyline quietly loaded in the background."',
  },
  {
    id: 'may-results',
    phaseLabel: 'Chapter II',
    title: 'May Results & Rumors',
    datePlaceholder: 'May Exam Season',
    locationPlaceholder: 'School Gossip HQ',
    story:
      'Asking around for her topper marks while school gossip invented a whole side-quest.',
    commentator: 'snape',
    commentatorName: 'Snape judges',
    commentary:
      '"Ten points for academic curiosity. Minus fifty to the rumor mill for turning simple topper marks into an entire drama series."',
  },
  {
    id: '4am-plot-twist',
    phaseLabel: 'Chapter III',
    title: '4:00 AM Plot Twist',
    datePlaceholder: '04:00 AM Sharp',
    locationPlaceholder: 'Instagram Follow Button',
    story:
      'Cancelled follow request, instant comeback—fate clearly ignored my overthinking.',
    commentator: 'harry',
    commentatorName: 'Harry laughs',
    commentary:
      '"Peak Gryffindor panic-cancel at 4 AM, followed immediately by destiny saying \'nice try, you\'re stuck talking now.\'"',
  },
  {
    id: 'google-form-1am',
    phaseLabel: 'Chapter IV',
    title: 'Google Form & 1 AM Calls',
    datePlaceholder: 'Peak Chaos Era',
    locationPlaceholder: 'Late-Night Owl Post',
    story:
      '"Hi", group-sourced form fills, Truth or Dare, and turning a 10 PM sleeper into a 1 AM owl.',
    commentator: 'hermione',
    commentatorName: 'Hermione observes',
    commentary:
      '"Recruiting every friend\'s phone for a single Google Form is chaotic genius—and good luck ever sleeping at 10 PM again."',
  },
  {
    id: 'detour-diwali',
    phaseLabel: 'Chapter V',
    title: 'The Detour & Diwali Reset',
    datePlaceholder: 'The Reset Arc',
    locationPlaceholder: 'Diwali Patch-Up',
    story:
      'A brief chaotic pause and a famously minimal birthday text turned into permanent comedy, patched up by Diwali.',
    commentator: 'snape',
    commentatorName: 'Snape deadpans',
    commentary:
      '"A suspiciously short birthday text, one brief pause, and festive fireworks fixing everything. Truly poetic potion timing."',
  },
  {
    id: '2190-days-later',
    phaseLabel: 'Chapter VI',
    title: '2,190 Days Later (730 In-Person)',
    datePlaceholder: 'Year 6 • Happy Birthday!',
    locationPlaceholder: 'Across Miles & Random IG Stories',
    story:
      'Posting random stories just to hear "Yaar antha ponnu?"—six years of lore, zero dull moments.',
    commentator: 'harry',
    commentatorName: 'Harry cheers',
    commentary:
      '"2,190 days total, 730 in-person, and still effortlessly funny from miles away. Happy birthday, legend!"',
  },
];

// ----------------------------------------------------------------------------
// 5. MEMORY POLAROIDS (Floating Inside Jokes)
// ----------------------------------------------------------------------------
export type PolaroidScene = 'google-form' | 'truth-dare' | 'wakeup-4am' | 'yaar-ponnu';

export interface PolaroidMemory {
  id: string;
  title: string;
  dateTag: string;
  photoUrl: string;
  sceneType: PolaroidScene;
  frontCaption: string;
  backStory: string;
  snapeStamp: string;
  tiltDeg: number;
}

export const POLAROID_SECTION_HEADER = {
  eyebrow: 'Enchanted Pensieve Snapshots',
  title: 'Inside Jokes That Need Zero Explanation',
  subtitle: 'Hover for a tilt. Tap any Polaroid to flip it over for the lore.',
};

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'pol-form',
    title: 'Group-Phone Google Form',
    dateTag: 'Exhibit A',
    photoUrl: '',
    sceneType: 'google-form',
    frontCaption: 'Why use one device when your friends have phones too?',
    backStory:
      'Recruiting an entire squad\'s phones just to fill out one Google Form—easily one of the funniest overengineered side-quests in history.',
    snapeStamp: 'Snape: "Blatant teamwork. Questionable sanity."',
    tiltDeg: -3,
  },
  {
    id: 'pol-tod',
    title: 'Truth or Dare Interrogator',
    dateTag: 'Exhibit B',
    photoUrl: '',
    sceneType: 'truth-dare',
    frontCaption: 'No Veritaserum required—she gets answers anyway.',
    backStory:
      'Cross-examinations sharper than Hermione\'s exam prep, turning a casual game into a full courtroom drama until 1 AM.',
    snapeStamp: 'Snape: "Almost as intimidating as me. Almost."',
    tiltDeg: 2.5,
  },
  {
    id: 'pol-4am',
    title: '4 AM Wake-Up Paragraph',
    dateTag: 'Exhibit C',
    photoUrl: '',
    sceneType: 'wakeup-4am',
    frontCaption: '4:00 AM decisions & waking up to pure plot twist.',
    backStory:
      'Between 4 AM follow-request panic-cancels and dramatic wake-up paragraphs, normal sleeping hours never stood a chance.',
    snapeStamp: 'Snape: "Do neither of you believe in sleep?"',
    tiltDeg: -2,
  },
  {
    id: 'pol-yaar',
    title: 'Yaar Antha Ponnu?',
    dateTag: 'Exhibit D',
    photoUrl: '',
    sceneType: 'yaar-ponnu',
    frontCaption: 'Posting random stories strictly for that exact reaction.',
    backStory:
      'Six years and 2,190 days deep, and still posting random stories just to wait for the iconic "Yaar antha ponnu?" message.',
    snapeStamp: 'Snape: "10 points for shameless consistency."',
    tiltDeg: 3.5,
  },
];

// ----------------------------------------------------------------------------
// 6. KAVIYA'S MAGICAL BIRTHDAY CARD
// ----------------------------------------------------------------------------
export interface MagicalProfile {
  cardEdition: string;
  name: string;
  subtitle: string;
  house: HogwartsHouse;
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
  cardEdition: 'Chocolate Frog Card • 2,190-Day Edition',
  name: HER_NAME,
  subtitle: `${HER_NICKNAME} • 9th-Grade Topper to 1 AM Owl`,
  house: HER_HOUSE,
  portraitUrl: '', // Custom Kaviya 2,190-Day Collector Crest renders by default (or drop a photo!)
  patronus: 'An Unfazed 1 AM Night Owl',
  patronusNote: 'Started as a strict 10 PM sleeper, evolved into a legendary late-night caller.',
  wand: '11¾ inches, Laurel Wood & Topper Focus Core',
  wandNote: 'Equally lethal for aceing May results and Truth or Dare cross-examinations.',
  housePoints: '2,190 pts (+730 in-person bonus; -10 for minimal birthday text lore)',
  magicalStrengths: [
    'Certified school topper energy with strict "school first" discipline',
    'Still surviving 2,190 days of chaotic stories without hitting block',
    'Turns ordinary check-ins into effortless, zero-awkwardness comfort',
    'Equal parts brainy voice-of-reason and top-tier inside-joke partner',
  ],
  hilariousWeaknesses: [
    'Once a peaceful 10 PM sleeper—completely defeated by 1 AM calls',
    'Can interrogate anyone during Truth or Dare like a Ministry Auror',
    'Knows every single embarrassing lore chapter since the 9th-grade benches',
    'Defenseless against random IG stories engineered for "Yaar antha ponnu?"',
  ],
};

// ----------------------------------------------------------------------------
// 7. SHORT & SWEET BIRTHDAY LETTER & "MISCHIEF MANAGED" FOOTER
// ----------------------------------------------------------------------------
export const CLOSING_LETTER = {
  eyebrow: 'Short & Sweet Birthday Owl',
  salutation: `Happy Birthday, ${HER_NAME}!`,
  paragraphs: [
    'No fancy labels needed—just happy you\'re still my safe, funny corner of the map. Happy birthday!',
  ],
  signOff: '2,190 days of lore and counting,',
  signature: 'Your 9th-Grade Bench Co-Conspirator',
  mischiefButtonText: 'Mischief Managed',
  snapeFinalPopupTitle: 'Final Birthday Verdict',
  snapeFinalQuote: '"Dismissed. Now go smile."',
  reopenButtonText: 'I Solemnly Swear... (Reopen Map)',
};
