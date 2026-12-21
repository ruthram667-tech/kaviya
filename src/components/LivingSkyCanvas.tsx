import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface LivingSkyCanvasProps {
  /** Brightens stars and calms ambient fog during the "Mischief Managed" finale */
  brightenStars?: boolean;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  depth: number; // 0.25..1 for scroll & mouse parallax
  phase: number;
  speed: number;
  isGold: boolean;
  baseAlpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface FogBank {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  warm: boolean;
  alpha: number;
  phase: number;
}

interface Ember {
  x: number;
  y: number;
  vy: number;
  size: number;
  swayPhase: number;
  swaySpeed: number;
  alpha: number;
}

export const LivingSkyCanvas: React.FC<LivingSkyCanvasProps> = ({
  brightenStars = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const brightenRef = useRef(brightenStars);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    brightenRef.current = brightenStars;
  }, [brightenStars]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);

    let stars: Star[] = [];
    let fogBanks: FogBank[] = [];
    let embers: Ember[] = [];
    let shootingStars: ShootingStar[] = [];

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = window.scrollY;

    let nextMeteorIn = 2.8 + Math.random() * 2.5;
    let nextLightningIn = 11 + Math.random() * 9;
    let lightningAlpha = 0;
    let lightningPulse = 0;

    let starBrightnessBoost = brightenRef.current ? 1 : 0;

    const initScene = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = isMobile ? 36 : 110;
      stars = Array.from({ length: starCount }, () => {
        const depth = 0.2 + Math.random() * 0.8;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.6 + depth * 1.4,
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.9 + Math.random() * 1.6,
          isGold: Math.random() > 0.62,
          baseAlpha: 0.3 + Math.random() * 0.55,
        };
      });

      const fogCount = isMobile ? 2 : 6;
      fogBanks = Array.from({ length: fogCount }, (_, i) => ({
        x: Math.random() * width,
        y: height * (0.2 + Math.random() * 0.68),
        rx: (isMobile ? 150 : 280) + Math.random() * 170,
        ry: (isMobile ? 65 : 110) + Math.random() * 60,
        vx: (i % 2 === 0 ? 1 : -1) * (5 + Math.random() * 7),
        warm: i % 3 === 0,
        alpha: 0.045 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2,
      }));

      const emberCount = isMobile ? 7 : 22;
      embers = Array.from({ length: emberCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: 14 + Math.random() * 22,
        size: 1.1 + Math.random() * 1.8,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 1.2 + Math.random() * 1.6,
        alpha: 0.25 + Math.random() * 0.5,
      }));
    };

    initScene();

    const drawStaticScene = () => {
      ctx.clearRect(0, 0, width, height);
      for (const fog of fogBanks) {
        const grad = ctx.createRadialGradient(fog.x, fog.y, 10, fog.x, fog.y, fog.rx);
        grad.addColorStop(
          0,
          fog.warm
            ? `rgba(202, 138, 64, ${fog.alpha})`
            : `rgba(72, 106, 152, ${fog.alpha})`,
        );
        grad.addColorStop(1, 'rgba(11, 14, 20, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(fog.x, fog.y, fog.rx, fog.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of stars) {
        ctx.fillStyle = s.isGold
          ? `rgba(242, 213, 114, ${s.baseAlpha})`
          : `rgba(244, 232, 193, ${s.baseAlpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (shouldReduceMotion) {
      drawStaticScene();
      const handleReducedResize = () => {
        initScene();
        drawStaticScene();
      };
      window.addEventListener('resize', handleReducedResize);
      return () => {
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / Math.max(width, 1) - 0.5) * 28;
      targetMouseY = (e.clientY / Math.max(height, 1) - 0.5) * 22;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleResize = () => {
      initScene();
    };

    let rafId = 0;
    let lastTime = performance.now();
    let isPaused = document.hidden;

    const handleVisibility = () => {
      if (document.hidden) {
        isPaused = true;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        isPaused = false;
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const spawnMeteor = () => {
      const startX = width * (0.15 + Math.random() * 0.7);
      const startY = height * (0.04 + Math.random() * 0.32);
      const dir = Math.random() > 0.35 ? 1 : -1;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: dir * (420 + Math.random() * 240),
        vy: 170 + Math.random() * 130,
        length: 75 + Math.random() * 65,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.45,
      });
    };

    const renderFrame = (now: number) => {
      if (isPaused) return;
      if (isMobile && now - lastTime < 30) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;
      const t = now / 1000;

      // Smooth pointer parallax easing
      mouseX += (targetMouseX - mouseX) * Math.min(1, dt * 4);
      mouseY += (targetMouseY - mouseY) * Math.min(1, dt * 4);

      const targetBoost = brightenRef.current ? 1 : 0;
      starBrightnessBoost += (targetBoost - starBrightnessBoost) * Math.min(1, dt * 1.6);

      ctx.clearRect(0, 0, width, height);

      // 1. Rare distant lightning illumination behind upper cloud layer
      nextLightningIn -= dt;
      if (nextLightningIn <= 0) {
        lightningAlpha = 0.14;
        lightningPulse = 0.32;
        nextLightningIn = 12 + Math.random() * 12;
      }
      if (lightningAlpha > 0.002) {
        const lx = width * (0.25 + Math.sin(t * 0.3) * 0.25 + 0.25);
        const ly = height * 0.16;
        const lGrad = ctx.createRadialGradient(lx, ly, 10, lx, ly, width * 0.55);
        lGrad.addColorStop(0, `rgba(175, 206, 255, ${lightningAlpha})`);
        lGrad.addColorStop(0.5, `rgba(105, 145, 205, ${lightningAlpha * 0.45})`);
        lGrad.addColorStop(1, 'rgba(11, 14, 20, 0)');
        ctx.fillStyle = lGrad;
        ctx.fillRect(0, 0, width, height * 0.75);

        lightningAlpha *= Math.pow(0.08, dt);
        if (lightningPulse > 0) {
          lightningPulse -= dt;
          if (lightningPulse <= 0.12 && lightningPulse > 0.08) {
            lightningAlpha = Math.max(lightningAlpha, 0.09);
          }
        }
      }

      // 2. Slow drifting fog banks (cool blue-grey & warm amber)
      for (const fog of fogBanks) {
        fog.x += fog.vx * dt;
        if (fog.x - fog.rx > width + 60) fog.x = -fog.rx - 40;
        if (fog.x + fog.rx < -60) fog.x = width + fog.rx + 40;

        const driftY = fog.y + Math.sin(t * 0.25 + fog.phase) * 14;
        const fogFade = fog.alpha * (1 - starBrightnessBoost * 0.45);
        const grad = ctx.createRadialGradient(fog.x, driftY, 10, fog.x, driftY, fog.rx);
        if (fog.warm) {
          grad.addColorStop(0, `rgba(202, 138, 64, ${fogFade})`);
          grad.addColorStop(0.55, `rgba(148, 86, 36, ${fogFade * 0.45})`);
        } else {
          grad.addColorStop(0, `rgba(74, 108, 154, ${fogFade})`);
          grad.addColorStop(0.55, `rgba(38, 58, 92, ${fogFade * 0.45})`);
        }
        grad.addColorStop(1, 'rgba(11, 14, 20, 0)');

        ctx.save();
        ctx.translate(fog.x, driftY);
        ctx.scale(1, fog.ry / fog.rx);
        ctx.translate(-fog.x, -driftY);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fog.x, driftY, fog.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Parallax twinkling stars
      for (const s of stars) {
        const px = ((s.x - mouseX * s.depth) % width + width) % width;
        const py =
          ((s.y - mouseY * s.depth - scrollY * 0.08 * s.depth) % height + height) %
          height;
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        const alpha = Math.min(
          1,
          (s.baseAlpha * twinkle + starBrightnessBoost * 0.38) *
            (1 + starBrightnessBoost * 0.25),
        );
        const radius = s.radius * (1 + starBrightnessBoost * 0.28);

        ctx.fillStyle = s.isGold
          ? `rgba(242, 213, 114, ${alpha})`
          : `rgba(244, 232, 193, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle star glow halo for brighter stars (skip extra fill pass on mobile)
        if (!isMobile && (s.radius > 1.55 || starBrightnessBoost > 0.35)) {
          ctx.fillStyle = s.isGold
            ? `rgba(212, 175, 55, ${alpha * 0.22})`
            : `rgba(244, 232, 193, ${alpha * 0.16})`;
          ctx.beginPath();
          ctx.arc(px, py, radius * 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Shooting stars every 3-6 seconds
      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0) {
        spawnMeteor();
        nextMeteorIn = 3 + Math.random() * 3;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const m = shootingStars[i];
        m.life += dt;
        if (m.life >= m.maxLife) {
          shootingStars.splice(i, 1);
          continue;
        }
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        const progress = m.life / m.maxLife;
        const alpha = Math.sin(progress * Math.PI);
        const speed = Math.hypot(m.vx, m.vy);
        const tailX = m.x - (m.vx / speed) * m.length;
        const tailY = m.y - (m.vy / speed) * m.length;

        const tailGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        tailGrad.addColorStop(0, 'rgba(242, 213, 114, 0)');
        tailGrad.addColorStop(0.6, `rgba(242, 213, 114, ${alpha * 0.45})`);
        tailGrad.addColorStop(1, `rgba(255, 250, 224, ${alpha})`);

        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 252, 238, ${alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Rising glowing embers
      for (const e of embers) {
        e.y -= e.vy * dt;
        e.swayPhase += e.swaySpeed * dt;
        e.x += Math.sin(e.swayPhase) * 14 * dt;

        if (e.y < -16) {
          e.y = height + 16;
          e.x = Math.random() * width;
        }

        const flicker = 0.6 + 0.4 * Math.sin(t * 3 + e.swayPhase);
        const emberAlpha = e.alpha * flicker * (1 - starBrightnessBoost * 0.35);

        ctx.fillStyle = `rgba(242, 213, 114, ${emberAlpha * 0.28})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 224, 130, ${emberAlpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    if (!isPaused) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
