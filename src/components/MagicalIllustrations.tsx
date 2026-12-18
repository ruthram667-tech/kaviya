import React, { useState } from 'react';
import { CharacterId, HogwartsHouse, PolaroidScene } from '../data/storyContent';

export const CharacterPortraitArt: React.FC<{
  characterId: CharacterId;
  portraitUrl?: string;
  name: string;
}> = ({ characterId, portraitUrl, name }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (portraitUrl && portraitUrl.trim().length > 0 && !imgFailed) {
    return (
      <img
        src={portraitUrl}
        alt={name}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top"
        loading="lazy"
      />
    );
  }

  if (characterId === 'harry') {
    return (
      <svg viewBox="0 0 220 220" className="h-full w-full" aria-label="Harry Potter stylized portrait">
        <defs>
          <radialGradient id="harryBg" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#9e1b1d" />
            <stop offset="65%" stopColor="#4c0304" />
            <stop offset="100%" stopColor="#1b0709" />
          </radialGradient>
        </defs>
        <rect width="220" height="220" fill="url(#harryBg)" />
        {/* Golden Snitch / Spark accents */}
        <circle cx="42" cy="48" r="2.5" fill="#f2d572" opacity="0.85" />
        <circle cx="182" cy="42" r="3" fill="#f2d572" opacity="0.7" />
        <circle cx="170" cy="145" r="2" fill="#f2d572" opacity="0.8" />
        {/* Gryffindor scarf & cloak */}
        <path d="M40 220 C44 166 76 154 110 154 C144 154 176 166 180 220 Z" fill="#171b24" />
        <path d="M72 162 L148 162 L142 192 L78 192 Z" fill="#740001" />
        <path d="M84 162 L98 162 L98 192 L84 192 Z" fill="#d4af37" />
        <path d="M122 162 L136 162 L136 192 L122 192 Z" fill="#d4af37" />
        {/* Neck & Face */}
        <rect x="97" y="135" width="26" height="26" rx="10" fill="#f2ccb0" />
        <ellipse cx="110" cy="102" rx="37" ry="44" fill="#f5d5bc" />
        {/* Messy Hair */}
        <path
          d="M68 95 C66 56 90 36 116 38 C143 39 156 58 152 94 C148 76 135 67 122 70 C114 60 98 63 87 72 C78 68 73 79 68 95 Z"
          fill="#1b1817"
        />
        <path d="M90 48 L84 32 L98 43 L112 29 L118 45 L133 34 L132 52" fill="#1b1817" />
        {/* Lightning Scar */}
        <path d="M122 68 L116 78 L123 79 L117 88" stroke="#d4af37" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        {/* Iconic Round Glasses */}
        <circle cx="93" cy="104" r="13" fill="rgba(244,232,193,0.12)" stroke="#2b1d12" strokeWidth="3.2" />
        <circle cx="127" cy="104" r="13" fill="rgba(244,232,193,0.12)" stroke="#2b1d12" strokeWidth="3.2" />
        <line x1="106" y1="104" x2="114" y2="104" stroke="#2b1d12" strokeWidth="3" />
        {/* Eyes & Chaotic Smirk */}
        <circle cx="93" cy="104" r="2.8" fill="#1a472a" />
        <circle cx="127" cy="104" r="2.8" fill="#1a472a" />
        <path d="M99 127 Q112 135 123 125" stroke="#7a3e30" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (characterId === 'hermione') {
    return (
      <svg viewBox="0 0 220 220" className="h-full w-full" aria-label="Hermione Granger stylized portrait">
        <defs>
          <radialGradient id="hermioneBg" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#856117" />
            <stop offset="68%" stopColor="#3b260b" />
            <stop offset="100%" stopColor="#140d06" />
          </radialGradient>
        </defs>
        <rect width="220" height="220" fill="url(#hermioneBg)" />
        {/* Floating Feather & Sparkles */}
        <path d="M168 42 Q184 52 174 74 Q162 60 168 42 Z" fill="#f4e8c1" opacity="0.85" />
        <circle cx="48" cy="54" r="2.5" fill="#f2d572" />
        <circle cx="176" cy="102" r="2.2" fill="#f2d572" />
        {/* Wavy Hair Back */}
        <path
          d="M52 162 C44 120 56 44 110 40 C164 44 176 120 168 162 C156 172 64 172 52 162 Z"
          fill="#4a2b18"
        />
        {/* Cloak & Time-Turner necklace */}
        <path d="M44 220 C48 168 78 156 110 156 C142 156 172 168 176 220 Z" fill="#171b24" />
        <path d="M90 158 L110 184 L130 158" fill="#f4e8c1" opacity="0.9" />
        <circle cx="110" cy="186" r="7" fill="none" stroke="#d4af37" strokeWidth="2.5" />
        <circle cx="110" cy="186" r="2.5" fill="#f2d572" />
        {/* Face */}
        <rect x="97" y="135" width="26" height="24" rx="10" fill="#f4cfb6" />
        <ellipse cx="110" cy="104" rx="35" ry="42" fill="#f7d6bf" />
        {/* Hair Front Curls */}
        <path
          d="M71 106 C69 65 88 45 110 45 C132 45 151 65 149 106 C142 82 126 71 110 73 C94 71 78 82 71 106 Z"
          fill="#5a351e"
        />
        {/* Confident Raised Brow & Eyes */}
        <path d="M84 91 Q93 86 101 91" stroke="#3b2214" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M119 88 Q128 82 137 88" stroke="#3b2214" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="93" cy="103" r="3" fill="#3a2315" />
        <circle cx="127" cy="103" r="3" fill="#3a2315" />
        {/* Knowing Smile */}
        <path d="M98 126 Q110 133 122 126" stroke="#8c4438" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" aria-label="Severus Snape stylized portrait">
      <defs>
        <radialGradient id="snapeBg" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#1a472a" />
          <stop offset="68%" stopColor="#0a1f13" />
          <stop offset="100%" stopColor="#050907" />
        </radialGradient>
      </defs>
      <rect width="220" height="220" fill="url(#snapeBg)" />
      {/* Potion Fumes */}
      <path d="M40 165 Q52 140 42 118" stroke="#45b36b" strokeWidth="2" opacity="0.45" fill="none" />
      <circle cx="175" cy="60" r="3" fill="#45b36b" opacity="0.55" />
      <circle cx="182" cy="75" r="2" fill="#d4af37" opacity="0.5" />
      {/* High-Collared Dark Robe */}
      <path d="M35 220 C42 158 76 148 110 148 C144 148 178 158 185 220 Z" fill="#0d1016" />
      <path d="M72 154 L86 122 L98 164 Z" fill="#171d26" />
      <path d="M148 154 L134 122 L122 164 Z" fill="#171d26" />
      {/* Face */}
      <ellipse cx="110" cy="102" rx="33" ry="42" fill="#ede0d4" />
      {/* Iconic Sleek Curtain Hair */}
      <path
        d="M64 152 C60 88 74 38 110 38 C146 38 160 88 156 152 L143 145 C144 102 137 70 110 64 C83 70 76 102 77 145 Z"
        fill="#121215"
      />
      {/* Deadpan Disappointed Brows */}
      <line x1="83" y1="90" x2="101" y2="94" stroke="#121215" strokeWidth="3" strokeLinecap="round" />
      <line x1="119" y1="94" x2="137" y2="87" stroke="#121215" strokeWidth="3" strokeLinecap="round" />
      <circle cx="93" cy="101" r="2.7" fill="#121215" />
      <circle cx="127" cy="101" r="2.7" fill="#121215" />
      {/* Aquiline Nose & Deadpan Straight Mouth */}
      <path d="M110 98 L108 116 L114 118" stroke="#bba89b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M98 129 Q110 126 122 130" stroke="#6c524b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const PolaroidSceneArt: React.FC<{
  sceneType: PolaroidScene;
  photoUrl?: string;
  title: string;
}> = ({ sceneType, photoUrl, title }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (photoUrl && photoUrl.trim().length > 0 && !imgFailed) {
    return (
      <img
        src={photoUrl}
        alt={title}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }

  switch (sceneType) {
    case 'google-form':
      return (
        <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="formBg" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#261938" />
              <stop offset="100%" stopColor="#0e101a" />
            </radialGradient>
          </defs>
          <rect width="240" height="200" fill="url(#formBg)" />
          {/* Three recruited friend phones */}
          <g transform="translate(34, 48) rotate(-10)">
            <rect width="42" height="72" rx="7" fill="#171e2e" stroke="#d4af37" strokeWidth="2" />
            <rect x="6" y="10" width="30" height="10" rx="2" fill="#740001" />
            <rect x="6" y="26" width="30" height="5" rx="2" fill="#f4e8c1" opacity="0.7" />
            <rect x="6" y="36" width="22" height="5" rx="2" fill="#f4e8c1" opacity="0.5" />
            <rect x="10" y="52" width="22" height="9" rx="4" fill="#d4af37" />
          </g>
          <g transform="translate(99, 34)">
            <rect width="44" height="78" rx="7" fill="#1b2336" stroke="#f2d572" strokeWidth="2.5" />
            <rect x="6" y="10" width="32" height="12" rx="2" fill="#1a472a" />
            <rect x="6" y="28" width="32" height="5" rx="2" fill="#f4e8c1" opacity="0.85" />
            <rect x="6" y="38" width="26" height="5" rx="2" fill="#f4e8c1" opacity="0.65" />
            <rect x="10" y="56" width="24" height="10" rx="4" fill="#d4af37" />
          </g>
          <g transform="translate(164, 52) rotate(10)">
            <rect width="42" height="72" rx="7" fill="#171e2e" stroke="#d4af37" strokeWidth="2" />
            <rect x="6" y="10" width="30" height="10" rx="2" fill="#740001" />
            <rect x="6" y="26" width="30" height="5" rx="2" fill="#f4e8c1" opacity="0.7" />
            <rect x="6" y="36" width="22" height="5" rx="2" fill="#f4e8c1" opacity="0.5" />
            <rect x="10" y="52" width="22" height="9" rx="4" fill="#d4af37" />
          </g>
          <text x="120" y="156" textAnchor="middle" fill="#f2d572" fontSize="11" fontWeight="bold" letterSpacing="1.5">
            SQUAD FORM SUBMISSION
          </text>
          <text x="120" y="176" textAnchor="middle" fill="#d9be7c" fontSize="10" letterSpacing="1.2">
            ALL PHONES RECRUITED
          </text>
        </svg>
      );
    case 'truth-dare':
      return (
        <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="todBg" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#1b3a28" />
              <stop offset="100%" stopColor="#0a1210" />
            </radialGradient>
          </defs>
          <rect width="240" height="200" fill="url(#todBg)" />
          {/* Veritaserum potion bottle */}
          <rect x="104" y="42" width="32" height="14" rx="3" fill="#d4af37" />
          <path d="M108 56 L132 56 L152 108 C156 122 144 134 120 134 C96 134 84 122 88 108 Z" fill="#13222b" stroke="#f2d572" strokeWidth="2.5" />
          <path d="M94 106 L146 106 L149 113 C149 124 136 129 120 129 C104 129 91 124 91 113 Z" fill="#68d391" opacity="0.7" />
          <circle cx="114" cy="116" r="3" fill="#fff7e2" />
          <circle cx="127" cy="112" r="2.2" fill="#fff7e2" />
          <circle cx="64" cy="64" r="2.5" fill="#f2d572" />
          <circle cx="176" cy="58" r="2.5" fill="#f2d572" />
          <text x="120" y="158" textAnchor="middle" fill="#f2d572" fontSize="11" fontWeight="bold" letterSpacing="1.6">
            TRUTH OR DARE TRIAL
          </text>
          <text x="120" y="176" textAnchor="middle" fill="#a7e3bc" fontSize="10" letterSpacing="1">
            VERITASERUM ACTIVE
          </text>
        </svg>
      );
    case 'wakeup-4am':
      return (
        <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="clockBg" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#321116" />
              <stop offset="100%" stopColor="#0b0e14" />
            </radialGradient>
          </defs>
          <rect width="240" height="200" fill="url(#clockBg)" />
          <circle cx="188" cy="40" r="18" fill="#f4e8c1" opacity="0.16" />
          <path d="M185 26 A14 14 0 1 0 198 48 A11 11 0 1 1 185 26 Z" fill="#f2d572" />
          <rect x="44" y="54" width="152" height="66" rx="12" fill="#131823" stroke="#d4af37" strokeWidth="2.5" />
          <text x="120" y="96" textAnchor="middle" fill="#f4e8c1" fontSize="28" fontWeight="bold" letterSpacing="2">
            04:00 AM
          </text>
          <text x="120" y="148" textAnchor="middle" fill="#f2d572" fontSize="11" fontWeight="bold" letterSpacing="1.4">
            PANIC CANCEL + COMEBACK
          </text>
          <text x="120" y="170" textAnchor="middle" fill="#d9be7c" fontSize="10" letterSpacing="1">
            SLEEP SCHEDULE: DEFEATED
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="storyBg" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#1b263b" />
              <stop offset="100%" stopColor="#0b0e14" />
            </radialGradient>
          </defs>
          <rect width="240" height="200" fill="url(#storyBg)" />
          {/* Glowing Story Avatar Ring */}
          <circle cx="120" cy="74" r="32" fill="none" stroke="#d4af37" strokeWidth="4" />
          <circle cx="120" cy="74" r="24" fill="#740001" />
          <text x="120" y="81" textAnchor="middle" fill="#f4e8c1" fontSize="20" fontWeight="bold">
            ✦
          </text>
          {/* Reply Bubble */}
          <rect x="34" y="120" width="172" height="36" rx="18" fill="#f4e8c1" />
          <text x="120" y="143" textAnchor="middle" fill="#2b1d12" fontSize="12.5" fontWeight="bold">
            &ldquo;Yaar antha ponnu?&rdquo;
          </text>
          <text x="120" y="178" textAnchor="middle" fill="#d9be7c" fontSize="10" letterSpacing="1.3">
            2,190 DAYS OF BAIT STORIES
          </text>
        </svg>
      );
  }
};

export const HouseCrestBadge: React.FC<{ house: HogwartsHouse }> = ({ house }) => {
  const palette: Record<HogwartsHouse, { bg: string; border: string; text: string; symbol: string }> = {
    Gryffindor: { bg: '#740001', border: '#d4af37', text: '#f4e8c1', symbol: '🦁' },
    Ravenclaw: { bg: '#0e1a40', border: '#c4a763', text: '#f4e8c1', symbol: '🦅' },
    Hufflepuff: { bg: '#2e2609', border: '#ecb939', text: '#f4e8c1', symbol: '🦡' },
    Slytherin: { bg: '#1a472a', border: '#c0c7ce', text: '#f4e8c1', symbol: '🐍' },
  };

  const theme = palette[house];

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold tracking-[0.16em] uppercase shadow-md"
      style={{
        backgroundColor: theme.bg,
        borderColor: theme.border,
        color: theme.text,
      }}
    >
      <span aria-hidden="true">{theme.symbol}</span>
      <span>{house}</span>
    </div>
  );
};
