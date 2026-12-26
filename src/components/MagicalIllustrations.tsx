import React, { useState } from 'react';
import { CharacterId } from '../data/storyContent';

export const CharacterPortraitArt: React.FC<{
  characterId: CharacterId;
  portraitUrl?: string;
  name: string;
}> = ({ characterId, portraitUrl, name }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (portraitUrl && portraitUrl.trim().length > 0 && !imgFailed) {
    const isTransparentCutout = portraitUrl.includes('-walk-');
    if (isTransparentCutout) {
      return (
        <div
          className="relative flex h-full w-full items-end justify-center overflow-hidden"
          style={{
            background:
              characterId === 'harry'
                ? 'radial-gradient(ellipse at 50% 34%, #b22a2a 0%, #5c0a0d 55%, #1c080a 100%)'
                : characterId === 'snape'
                  ? 'radial-gradient(ellipse at 50% 38%, #245f39 0%, #102a1a 56%, #070d0a 100%)'
                  : 'radial-gradient(ellipse at 50% 35%, #9e7420 0%, #4a330e 58%, #181006 100%)',
          }}
        >
          <img
            src={portraitUrl}
            alt={name}
            onError={() => setImgFailed(true)}
            className="h-[96%] w-[96%] object-contain object-bottom"
            loading="eager"
            decoding="async"
          />
        </div>
      );
    }

    return (
      <picture className="contents">
        <source
          srcSet={portraitUrl.replace(/\.(png|jpe?g)$/i, '.webp')}
          type="image/webp"
        />
        <img
          src={portraitUrl}
          width="480"
          height="640"
          alt={name}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </picture>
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
        <path d="M40 220 C44 166 76 154 110 154 C144 154 176 166 180 220 Z" fill="#171b24" />
        <path d="M72 162 L148 162 L142 192 L78 192 Z" fill="#740001" />
        <ellipse cx="110" cy="102" rx="37" ry="44" fill="#f5d5bc" />
        <circle cx="93" cy="104" r="13" fill="rgba(244,232,193,0.12)" stroke="#2b1d12" strokeWidth="3.2" />
        <circle cx="127" cy="104" r="13" fill="rgba(244,232,193,0.12)" stroke="#2b1d12" strokeWidth="3.2" />
        <line x1="106" y1="104" x2="114" y2="104" stroke="#2b1d12" strokeWidth="3" />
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
        <path d="M52 162 C44 120 56 44 110 40 C164 44 176 120 168 162 C156 172 64 172 52 162 Z" fill="#4a2b18" />
        <ellipse cx="110" cy="104" rx="35" ry="42" fill="#f7d6bf" />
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
      <path d="M35 220 C42 158 76 148 110 148 C144 148 178 158 185 220 Z" fill="#0d1016" />
      <ellipse cx="110" cy="102" rx="33" ry="42" fill="#ede0d4" />
      <path
        d="M64 152 C60 88 74 38 110 38 C146 38 160 88 156 152 L143 145 C144 102 137 70 110 64 C83 70 76 102 77 145 Z"
        fill="#121215"
      />
    </svg>
  );
};
