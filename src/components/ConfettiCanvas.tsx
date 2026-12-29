import React, { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  /** Incrementa este contador para disparar una nueva ráfaga pastel */
  burstKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'rect' | 'circle' | 'star';
  life: number;
  maxLife: number;
}

const PASTEL_COLORS = ['#CDB4FF', '#A8E6CF', '#FFB5A7', '#FCE8A6', '#F4BFD4', '#F4EFE6'];

export const ConfettiCanvas: React.FC<ConfettiCanvasProps> = ({ burstKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Origen cerca de la parte inferior central (donde está el botón de descargar carta)
    const originX = width * 0.5;
    const originY = height * 0.78;

    const shapes: Particle['shape'][] = ['rect', 'rect', 'circle', 'star'];
    const count = 92;

    for (let i = 0; i < count; i++) {
      const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.38;
      const speed = 4.2 + Math.random() * 6.8;
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 44,
        y: originY + (Math.random() - 0.5) * 18,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - 2.6,
        swayAmp: 0.25 + Math.random() * 0.55,
        swayFreq: 0.025 + Math.random() * 0.028,
        swayPhase: Math.random() * Math.PI * 2,
        size: 5 + Math.random() * 5.8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.095,
        color: PASTEL_COLORS[i % PASTEL_COLORS.length],
        shape: shapes[i % shapes.length],
        life: 0,
        maxLife: 220 + Math.random() * 110,
      });
    }

    const drawStar = (c: CanvasRenderingContext2D, r: number) => {
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const mid = a + Math.PI / 4;
        if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        c.lineTo(Math.cos(mid) * (r * 0.35), Math.sin(mid) * (r * 0.35));
      }
      c.closePath();
      c.fill();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const next: Particle[] = [];

      for (const p of particlesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;

        p.vx *= 0.986;
        p.vy = p.vy * 0.986 + 0.088; // caída suave y prolongada
        const sway = Math.sin(p.life * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.x += p.vx + sway;
        p.y += p.vy;
        p.rotation += p.vRot;

        const alpha =
          p.life > p.maxLife * 0.68
            ? Math.max(0, 1 - (p.life - p.maxLife * 0.68) / (p.maxLife * 0.32))
            : 1;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.65, -p.size * 0.35, p.size * 1.3, p.size * 0.7);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawStar(ctx, p.size * 0.72);
        }
        ctx.restore();
        next.push(p);
      }

      particlesRef.current = next;

      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(tick);
    }
  }, [burstKey]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
};
