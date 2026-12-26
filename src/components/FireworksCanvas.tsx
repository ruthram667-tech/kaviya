import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../hooks/useDeviceTier';
import { useInView } from '../hooks/useInView';

interface FireworksCanvasProps {
  active: boolean;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  hueColor: string;
  isTextBurst: boolean;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  isTextSpark?: boolean;
}

const PALETTE = ['#f2d572', '#d4af37', '#f4e8c1', '#c73a3b', '#52b788'];
const MAX_SPARKS_DESKTOP = 240;

/** Samples pixel coordinates of bold "KAVIYA" text on an offscreen canvas for particle-text fireworks */
function sampleWordPoints(word: string, fontSize: number, step: number): Array<{ dx: number; dy: number }> {
  const off = document.createElement('canvas');
  off.width = Math.ceil(fontSize * word.length * 0.95);
  off.height = Math.ceil(fontSize * 1.45);
  const octx = off.getContext('2d');
  if (!octx) return [];
  octx.fillStyle = '#ffffff';
  octx.font = `700 ${fontSize}px Cinzel, Georgia, serif`;
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText(word, off.width / 2, off.height / 2);

  const img = octx.getImageData(0, 0, off.width, off.height).data;
  const pts: Array<{ dx: number; dy: number }> = [];
  for (let y = 0; y < off.height; y += step) {
    for (let x = 0; x < off.width; x += step) {
      if (img[(y * off.width + x) * 4 + 3] > 140) {
        pts.push({ dx: x - off.width / 2, dy: y - off.height / 2 });
      }
    }
  }
  return pts;
}

export const FireworksCanvas: React.FC<FireworksCanvasProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inView = useInView(canvasRef);
  const activeRef = useRef(active && inView);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    activeRef.current = active && inView;
  }, [active, inView]);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let isMobile = width < 768 || tier !== 'high';
    let dpr = getTierDpr(tier);
    let maxSparks = scaleParticles(MAX_SPARKS_DESKTOP, tier);
    let kaviyaPts = sampleWordPoints('KAVIYA', isMobile ? 38 : 62, tier === 'low' ? 6 : isMobile ? 5 : 4);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      tier = getDeviceTier();
      isMobile = width < 768 || tier !== 'high';
      dpr = getTierDpr(tier);
      maxSparks = scaleParticles(MAX_SPARKS_DESKTOP, tier);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      kaviyaPts = sampleWordPoints('KAVIYA', isMobile ? 38 : 62, tier === 'low' ? 6 : isMobile ? 5 : 4);
    };

    resize();

    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    let nextLaunchIn = 0.25;
    let launchCounter = 0;
    let lastMobileDraw = 0;

    const launchRocket = () => {
      if (rockets.length >= (tier === 'low' ? 1 : isMobile ? 2 : 3)) return;
      launchCounter += 1;
      const isTextBurst = launchCounter % 3 === 1 && kaviyaPts.length > 0;
      const x = isTextBurst ? width * 0.5 : width * (0.14 + Math.random() * 0.72);
      rockets.push({
        x,
        y: height * 0.85,
        vx: isTextBurst ? 0 : (Math.random() - 0.5) * 45,
        vy: -(330 + Math.random() * 120),
        targetY: isTextBurst ? height * 0.26 : height * (0.15 + Math.random() * 0.28),
        hueColor: isTextBurst ? '#f2d572' : PALETTE[Math.floor(Math.random() * PALETTE.length)],
        isTextBurst,
      });
    };

    const burstRocket = (r: FireworkRocket) => {
      const cap = maxSparks;

      if (r.isTextBurst && kaviyaPts.length > 0) {
        const textCap = scaleParticles(120, tier);
        const stride = Math.max(1, Math.ceil(kaviyaPts.length / textCap));
        for (let i = 0; i < kaviyaPts.length; i += stride) {
          if (sparks.length >= cap) sparks.shift();
          const pt = kaviyaPts[i];
          sparks.push({
            x: r.x + pt.dx,
            y: r.y + pt.dy,
            vx: pt.dx * 0.08 + (Math.random() - 0.5) * 6,
            vy: pt.dy * 0.08 + (Math.random() - 0.5) * 6,
            color: i % 3 === 0 ? '#fff6d1' : '#f2d572',
            size: isMobile ? 1.9 : 2.1,
            life: 0,
            maxLife: 2.0 + Math.random() * 0.35,
            isTextSpark: true,
          });
        }
        return;
      }

      const count = scaleParticles(30, tier);
      for (let i = 0; i < count; i++) {
        if (sparks.length >= cap) sparks.shift();
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
        const speed = 55 + Math.random() * 135;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.2 ? r.hueColor : '#fff7dc',
          size: 1.5 + Math.random() * 1.8,
          life: 0,
          maxLife: 1.0 + Math.random() * 0.5,
        });
      }
    };

    const unsubscribe = rafHub.subscribe((now, rawDt) => {
      if (isMobile && now - lastMobileDraw < 30) return;
      lastMobileDraw = now;
      if (!activeRef.current && rockets.length === 0 && sparks.length === 0) return;

      const dt = Math.min(rawDt, 0.06);
      ctx.clearRect(0, 0, width, height);

      if (activeRef.current) {
        nextLaunchIn -= dt;
        if (nextLaunchIn <= 0) {
          launchRocket();
          nextLaunchIn = (isMobile ? 2.1 : 1.35) + Math.random() * 0.9;
        }
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 120 * dt;

        ctx.fillStyle = r.hueColor;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -40) {
          burstRocket(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }

        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.isTextSpark) {
          s.vx *= 0.94;
          s.vy = s.vy * 0.94 + 8 * dt;
        } else {
          s.vy += 85 * dt;
          s.vx *= 0.975;
          s.vy *= 0.975;
        }

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = alpha * 0.92;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    });

    window.addEventListener('resize', resize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
};
