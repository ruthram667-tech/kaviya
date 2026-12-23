/**
 * ============================================================================
 *  KAVIYA'S BIRTHDAY CELEBRATION CONFIG (Birthday-Only Edition)
 * ============================================================================
 *  Real images in `public/images/`:
 *   - ./images/harry.png
 *   - ./images/hermione.png
 *   - ./images/snape.png
 *   - ./images/hogwarts.jpg
 * ============================================================================
 */

export type HogwartsHouse = 'Gryffindor' | 'Ravenclaw' | 'Hufflepuff' | 'Slytherin';
export type CharacterId = 'harry' | 'hermione' | 'snape';

export const HER_NAME = 'Kaviya'; // <-- Customize name here if needed
export const HER_HOUSE: HogwartsHouse = 'Ravenclaw';

export const EXPERIENCE_DISCLAIMERS = {
  headphoneBanner: 'Use Headphones for the Best Experience',
  privateEntranceBadge: 'Private Owl Post • Strictly For Kaviya Only',
  privateEntranceNote:
    'This page was made exclusively for you, Kaviya. Please put on your headphones and watch it alone in a quiet moment.',
};

// ----------------------------------------------------------------------------
// 1. WAX SEAL ENTRANCE
// ----------------------------------------------------------------------------
export const ENTRANCE_CONTENT = {
  owlPostTag: 'Special Birthday Owl Post',
  addressedTo: `Strictly Royal & Celebratory — For ${HER_NAME}`,
  sealLetter: HER_NAME.trim().charAt(0).toUpperCase() || 'K',
  sealHint: 'Tap the crimson wax seal to break the charm',
  warningHeadline: 'Special Owl Post!',
  warningMessage: `Special Owl Post: A birthday decree has arrived for ${HER_NAME}.`,
  warningSubtext:
    '(Expect magical birthday wishes, glowing candles, zero Monday energy, and mild roasting from Severus Snape.)',
  unlockButtonText: 'Alohomora',
};

// ----------------------------------------------------------------------------
// 2. HERO BIRTHDAY BANNER
// ----------------------------------------------------------------------------
export const HERO_CONTENT = {
  eyebrow: `Hogwarts Birthday Dispatch • For ${HER_NAME}`,
  headline: `Happy Birthday, ${HER_NAME}!`,
  subtitle:
    'Wishing you a spellbinding year filled with big joy, ridiculous amounts of cake, and strictly zero Mondays.',
  badgeLeft: 'Cake Quota: Unlimited',
  badgeMiddle: 'Vibes: Pure Magic',
  badgeRight: 'Mondays Allowed: Zero',
  scrollPrompt: 'Scroll down for wishes from the Trio',
};

// ----------------------------------------------------------------------------
// 3. BIRTHDAY WISHES FROM THE TRIO (Real Images + 3D Flip Cards)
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
  birthdayBlessing: string;
  bonusQuotes: string[];
  extraButtonLabel: string;
}

export const TRIO_CHARACTERS: TrioCharacter[] = [
  {
    id: 'harry',
    name: 'Harry Potter',
    titleBadge: 'Adventure • Maximum Cake',
    themeColor: 'crimson',
    portraitUrl: './images/harry-walk-4.png',
    frontQuote: '"Happy Birthday, Kaviya! Ready for a year of pure magic and zero curses?"',
    frontPrompt: 'Click to flip for Harry\'s birthday wish',
    backHeadline: 'Big Adventures & Extra Frosting',
    backBody: `Happy Birthday, ${HER_NAME}! Wishing you a brilliant year packed with unforgettable adventures, zero Dementors or curses, spontaneous laughs, and the absolute maximum slice of birthday cake.`,
    birthdayBlessing:
      'May every wild idea turn into a great story and every broomstick flight land smoothly.',
    bonusQuotes: [
      '"Officially prescribing you Felix Felicis luck for every single day ahead!"',
      '"Rule #1 of your birthday: calories in celebratory butterbeer and cake do not count."',
      '"Raise a wand, make a giant wish, and claim the biggest slice at the table."',
    ],
    extraButtonLabel: 'Another Wish from Harry',
  },
  {
    id: 'hermione',
    name: 'Hermione Granger',
    titleBadge: 'Top Marks • Endless Snacks',
    themeColor: 'gold',
    portraitUrl: './images/hermione.png',
    frontQuote: '"Happy Birthday! Top marks in fun and a strictly enforced snack schedule."',
    frontPrompt: 'Click to flip for Hermione\'s birthday note',
    backHeadline: 'Organized Joy & A+ Celebrations',
    backBody: `Happy Birthday, ${HER_NAME}! According to my very thorough calculations, you deserve top marks in pure fun, flawlessly organized celebrations, easy mornings, and an endless supply of your favorite snacks.`,
    birthdayBlessing:
      'Even the Hogwarts library agrees: today is reserved strictly for smiling and zero stress.',
    bonusQuotes: [
      '"I double-checked the Ministry calendar: you are legally required to take it easy today."',
      '"It\'s \'Happy Birth-DAY,\' not \'Birth-day\'—and yours is officially rated 10/10."',
      '"Schedule for today: 1. Eat snacks. 2. Laugh loudly. 3. Repeat indefinitely."',
    ],
    extraButtonLabel: 'Another Note from Hermione',
  },
  {
    id: 'snape',
    name: 'Severus Snape',
    titleBadge: 'Reluctant Roast • Cake Inspector',
    themeColor: 'emerald',
    portraitUrl: './images/snape.png',
    frontQuote: '"Turn to page 394... of your rapidly advancing birthday celebration."',
    frontPrompt: 'Click for Snape\'s deadpan verdict',
    backHeadline: 'An Unenthusiastic Birthday Address',
    backBody:
      'Another year older... obviously. Ten points to your house for surviving it. Now eat your cake.',
    birthdayBlessing: `"Actually, make that fifty points to ${HER_HOUSE}—purely because your birthday is one of the few tolerable occasions in this castle."`,
    bonusQuotes: [
      '"I brewed zero calming draughts today because frankly, you look bright enough without them. Happy birthday."',
      '"Do not waste this day checking emails or worrying about tomorrow. Obviously."',
      '"Have a second slice of cake. That is an order from the Potions dungeon."',
    ],
    extraButtonLabel: 'Another Snape Verdict',
  },
];

// ----------------------------------------------------------------------------
// 4. HOGWARTS BIRTHDAY DECREE (Short, Punchy Parchment Blessing)
// ----------------------------------------------------------------------------
export const BIRTHDAY_DECREE = {
  eyebrow: 'Ministry of Celebration • Decree No. 394',
  title: 'The Hogwarts Birthday Decree',
  salutation: `To ${HER_NAME},`,
  lines: [
    `By order of the owls, floating candles, and every good star in tonight's sky—this day officially belongs to you.`,
    `Sending the warmest birthday wishes right across the miles: may this year bring you calm mornings, loud laughter, lucky plot twists, and every sweet thing you deserve.`,
    `No overthinking allowed today—just good music, great people, and your favorite cake.`,
  ],
  signOff: 'Warmest birthday cheers across the miles,',
  signature: 'Your Hogwarts Birthday Hosts (and a smiling co-conspirator)',
};

// ----------------------------------------------------------------------------
// 5. INTERACTIVE HAGRID CAKE / WAND FIRE SPELL
// ----------------------------------------------------------------------------
export const BIRTHDAY_CAKE_CONTENT = {
  eyebrow: 'Enchanted Wand Spell',
  title: 'Happee Birthdae, Kaviya!',
  subtitle:
    'Wave Harry\'s wand to shoot magical fire onto the candles—then make your wish and blow them out!',
  cakeImageSrc: './images/hagrid-cake.png',
  wandImageSrc: './images/wand.png',
  /** Optional custom spell audio path (falls back to synthesized wand fire sound if not present) */
  spellAudioSrc: './audio/spell-audio.mp3',
  buttonLight: 'Cast Wand Fire & Light Candles',
  buttonBlow: 'Make a Wish & Blow Candles',
  buttonRelight: 'Cast Wand Fire Again',
  castingLabel: 'Incendio! Sending fire from the wand...',
  toastMessage: `"Happee Birthdae, ${HER_NAME}! May every wish on this cake come true—zero Mondays, maximum magic!"`,
  blownMessage: 'Whoosh! Wish locked into the stars. Tap again anytime to relight!',
};

// ----------------------------------------------------------------------------
// 6. FINAL PERSONAL VOICE WISH (Last Wish Audio — Password Protected)
// ----------------------------------------------------------------------------
export const LAST_WISH_AUDIO = {
  eyebrow: 'Final Birthday Wish • Headphones On',
  title: 'One Last Wish, In My Own Voice',
  subtitle:
    'Before you close the parchment, press play below for one final personal birthday wish—just for you.',
  privateReminder: 'Private Voice Owl • Made only for Kaviya',
  audioSrc: './audio/last-wish.mp4',
  playLabel: 'Play My Final Birthday Wish',
  pauseLabel: 'Pause Final Wish',
  replayLabel: 'Listen Again',
  duckingHint: 'Background music pauses gently while this plays.',
  /** Normalized digits for "12 27 2007" (accepts 12 27 2007, 12/27/2007, 12-27-2007, or 12272007) */
  passwordDigits: '12272007',
  lockedTitle: 'Protected by a Hogwarts Vault Charm',
  lockedSubtitle:
    'Enter the secret date to unlock this private voice wish for Kaviya.',
  passwordPlaceholder: 'MM DD YYYY',
  passwordHint: 'Hint: Your special day in MM DD YYYY format',
  unlockButtonLabel: 'Unlock Final Wish',
  wrongPasswordText:
    'Not quite! Snape says: check the Month Day Year (MM DD YYYY) and try again.',
};

// ----------------------------------------------------------------------------
// 7. SPECIAL BIRTHDAY WISHES (Harry -> Snape -> Ronaldo -> Tamil Note -> Ajith)
// ----------------------------------------------------------------------------
export const SPECIAL_WISHES_CONTENT = {
  eyebrow: 'Surprise Royal Arrivals',
  heading: 'Special Birthday Wishes',
  summonButtonLabel: 'Start Wishes',
  replayButtonLabel: 'Replay All Wishes',
  harry: {
    name: 'Harry Potter',
    label: 'Harry Potter says',
    message: `"Expecto Birthday-um! Happy Birthday, ${HER_NAME}! Wishing you a magical year ahead, zero bad days, and way too much cake!"`,
  },
  snape: {
    name: 'Severus Snape',
    label: 'Severus Snape remarks',
    message:
      '"Another year older... obviously. Try not to let the celebration go to your head. Ten points for surviving another year. Now go eat your cake."',
  },
  ronaldo: {
    name: 'Cristiano Ronaldo',
    label: 'CR7 Celebrates',
    message: `"SIUUU! Happy Birthday, ${HER_NAME}! Play bold, smile like a champion, score unlimited happiness this year—and yes, celebrate every single cake slice!"`,
  },
  tamilNote: {
    badge: 'தமிழ் வாழ்த்து • Tamil Birthday Note',
    headline: 'இனிய பிறந்தநாள் நல்வாழ்த்துக்கள், காவியா!',
    lines: [
      'என்றும் சிரிப்போடும் சந்தோஷத்தோடும் இந்த புதிய வருடம் முழுக்க அழகாக அமைய வாழ்த்துக்கள்!',
      'கனவுகள் எல்லாம் நிஜமாகட்டும், நல்ல மனசுக்கு நல்லதே நடக்கட்டும் — இன்று முழுக்க கேக் சாப்பிட்டு கொண்டாடு!',
    ],
    transliteration:
      'Endrum sirippodum sandhoshatthodum indha pudhiya varudam azhagaaga amaiya vaazhthukkal! (Always stay smiling & happy — celebrate big today!)',
  },
  ajith: {
    name: 'Ajith Kumar',
    label: 'AK Style Wish',
    message: `"Happy Birthday, ${HER_NAME}! Vaazhndhu kaattunga — stay calm, stay kind, and never stop chasing what makes you genuinely happy. Always keep that classy smile!"`,
  },
};

// ----------------------------------------------------------------------------
// 8. FRIENDLY-JOKE BIRTHDAY QUIZ
// ----------------------------------------------------------------------------
export interface QuizQuestion {
  id: string;
  judge: 'Harry' | 'Hermione' | 'Snape';
  question: string;
  options: Array<{
    label: string;
    reaction: string;
    points: number;
  }>;
}

export const FUN_QUIZ_CONTENT = {
  eyebrow: 'Hogwarts Common Room Quiz',
  title: 'Friendly Birthday Quiz',
  subtitle:
    'Five completely scientific, mildly chaotic questions for Kaviya—don\'t worry, every answer scores smiles!',
  questions: [
    {
      id: 'q1',
      judge: 'Harry' as const,
      question: 'Official birthday rule #1: How big should Kaviya\'s cake slice be?',
      options: [
        {
          label: 'Tiny polite corner piece',
          reaction: 'Objection! Rejected by Hogwarts Law. Try again mentally—grab double!',
          points: 1,
        },
        {
          label: 'Half the cake (for science)',
          reaction: 'Peak Gryffindor bravery! Harry officially approves this strategy.',
          points: 2,
        },
        {
          label: 'Just take the whole box and guard it',
          reaction: 'Legend status unlocked. Even Hagrid is impressed.',
          points: 2,
        },
      ],
    },
    {
      id: 'q2',
      judge: 'Hermione' as const,
      question: 'If Monday shows up uninvited on your birthday, what spell do you cast?',
      options: [
        {
          label: '"Expelliarmus Monday!"',
          reaction: 'Crisp pronunciation! Top marks in Defense Against Boring Days.',
          points: 2,
        },
        {
          label: 'Pretend my phone has zero signal all day',
          reaction: 'Surprisingly effective Muggle magic. Approved!',
          points: 2,
        },
        {
          label: 'Hand it to Snape to deal with',
          reaction: 'Poor Monday never stood a chance. Brilliant delegation.',
          points: 2,
        },
      ],
    },
    {
      id: 'q3',
      judge: 'Snape' as const,
      question: 'Snape asks: What is the true secret ingredient in a great birthday?',
      options: [
        {
          label: 'Good food & zero alarms',
          reaction: '"Obviously... the only correct textbook answer." +10 points.',
          points: 2,
        },
        {
          label: 'Non-stop laughs with favorite people',
          reaction: '"Marginally sentimental... yet undeniably accurate. Fine, +10 points."',
          points: 2,
        },
        {
          label: 'Dramatic entrance like a movie star',
          reaction: '"Bold choice. Just try not to trip on your cloak." +8 points.',
          points: 1,
        },
      ],
    },
    {
      id: 'q4',
      judge: 'Harry' as const,
      question: 'Quick! Who should deliver your birthday gift next year?',
      options: [
        {
          label: 'Hedwig the snowy owl',
          reaction: 'Classic choice! Fast delivery, slight chance of dropping frosting.',
          points: 2,
        },
        {
          label: 'Ronaldo doing a "SIUUU" drop-off',
          reaction: 'World-record celebration in the living room guaranteed!',
          points: 2,
        },
        {
          label: 'Ajith riding in calmly on a bike',
          reaction: 'Maximum swag level reached. Crowd goes wild!',
          points: 2,
        },
      ],
    },
    {
      id: 'q5',
      judge: 'Hermione' as const,
      question: 'Final question: How awesome is Kaviya officially rated today?',
      options: [
        {
          label: '10/10 — zero debates allowed',
          reaction: 'Mathematically verified! Case closed.',
          points: 2,
        },
        {
          label: '100/10 with bonus frosting',
          reaction: 'Exceeds Expectations — Straight O+ on every exam!',
          points: 2,
        },
        {
          label: 'Too iconic to fit on a chart',
          reaction: 'Correct! Even the Hogwarts library ran out of paper.',
          points: 2,
        },
      ],
    },
  ] satisfies QuizQuestion[],
  resultBadgeTitle: 'Certified Chief Wizard of Smiles',
  resultNote:
    'Whether you scored polite laughs or maximum chaos, you passed with flying gold sparks. Now go light those candles!',
};

// ----------------------------------------------------------------------------
// 9. CLOSING SKY FOOTER ("MISCHIEF MANAGED")
// ----------------------------------------------------------------------------
export const CLOSING_FOOTER = {
  promptNote: 'Ready to tuck the parchment back into the night sky?',
  mischiefButtonText: 'Mischief Managed',
  snapeFinalPopupTitle: 'Final Birthday Sign-Off',
  snapeFinalQuote: '"Dismissed. Enjoy your day."',
  reopenButtonText: 'I Solemnly Swear... (Reopen Wishes)',
};
