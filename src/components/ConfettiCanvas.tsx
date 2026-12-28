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

    // Origen cerca de la parte inferior central (donde está el botón de celebrar)
    const originX = width * 0.5;
    const originY = height * 0.78;

    const shapes: Particle['shape'][] = ['rect', 'rect', 'circle', 'star'];
    const count = 82;

    for (let i = 0; i < count; i++) {
      const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      const speed = 5.5 + Math.random() * 9.5;
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 16,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - 2.2,
        size: 5 + Math.random() * 5.5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        color: PASTEL_COLORS[i % PASTEL_COLORS.length],
        shape: shapes[i % shapes.length],
        life: 0,
        maxLife: 110 + Math.random() * 55,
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

        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.19; // gravedad suave
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        const alpha =
          p.life > p.maxLife * 0.72
            ? Math.max(0, 1 - (p.life - p.maxLife * 0.72) / (p.maxLife * 0.28))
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
