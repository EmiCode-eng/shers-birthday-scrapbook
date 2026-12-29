import { useEffect, useRef } from 'react';
import type React from 'react';

export type EyeTrackingPhase =
  | 'idle'
  | 'folding'
  | 'lidOpen'
  | 'dropping'
  | 'closing'
  | 'settled';

interface UseCatEyeTrackingOptions {
  phase: EyeTrackingPhase;
  isActive: boolean;
  svgRef: React.RefObject<SVGSVGElement | null>;
  leftPupilRef: React.RefObject<SVGGElement | null>;
  rightPupilRef: React.RefObject<SVGGElement | null>;
  leftLidRef: React.RefObject<SVGRectElement | null>;
  rightLidRef: React.RefObject<SVGRectElement | null>;
  noteRef: React.RefObject<HTMLButtonElement | null>;
  slipRef: React.RefObject<HTMLDivElement | null>;
  settledNoteRef: React.RefObject<SVGGElement | null>;
}

/** Centros locales (en coordenadas viewBox del SVG) de los dos ojos del michi */
const LEFT_EYE_CENTER = { x: 194 + 27, y: 134 + 29 };
const RIGHT_EYE_CENTER = { x: 194 + 40.5, y: 134 + 29 };
const MAX_OFFSET_X = 2.05;
const MAX_OFFSET_Y = 1.95;

function clampEyeOffset(dxPx: number, dyPx: number): { x: number; y: number } {
  // Saturación suave con tanh para que la mirada nunca dé saltos bruscos
  const scale = 72;
  const rx = Math.tanh(dxPx / scale) * MAX_OFFSET_X;
  const ry = Math.tanh(dyPx / scale) * MAX_OFFSET_Y;
  // Limitar dentro de la elipse máxima permitida
  const mag = Math.hypot(rx / MAX_OFFSET_X, ry / MAX_OFFSET_Y);
  if (mag > 1) {
    return { x: rx / mag, y: ry / mag };
  }
  return { x: rx, y: ry };
}

function getElementCenter(el: Element | null): { x: number; y: number } | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

/**
 * Controla a 60fps (sin re-renders de React) la mirada y el parpadeo suave
 * del michi gris sentado junto al frasco de cosas buenas.
 */
export function useCatEyeTracking({
  phase,
  isActive,
  svgRef,
  leftPupilRef,
  rightPupilRef,
  leftLidRef,
  rightLidRef,
  noteRef,
  slipRef,
  settledNoteRef,
}: UseCatEyeTrackingOptions) {
  const phaseRef = useRef<EyeTrackingPhase>(phase);
  const phaseChangedAtRef = useRef<number>(performance.now());
  const curOffsetRef = useRef<{ lx: number; ly: number; rx: number; ry: number }>({
    lx: -0.9,
    ly: -1.4,
    rx: -0.9,
    ry: -1.4,
  });

  // Estado interno del parpadeo suave
  const blinkRef = useRef<{
    nextAt: number;
    startedAt: number | null;
    duration: number;
  }>({
    nextAt: performance.now() + 3400,
    startedAt: null,
    duration: 220,
  });

  useEffect(() => {
    const prev = phaseRef.current;
    phaseRef.current = phase;
    phaseChangedAtRef.current = performance.now();

    // Parpadeo lento y cálido justo cuando la nota descansa dentro del frasco
    if (prev !== 'settled' && phase === 'settled') {
      blinkRef.current.nextAt = performance.now() + 520;
      blinkRef.current.duration = 460;
    }
  }, [phase]);

  useEffect(() => {
    if (!isActive) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let lastTime = performance.now();

    const setPupil = (el: SVGGElement | null, x: number, y: number) => {
      if (!el) return;
      el.setAttribute('transform', `translate(${x.toFixed(2)}, ${y.toFixed(2)})`);
    };

    const setLid = (el: SVGRectElement | null, scaleY: number) => {
      if (!el) return;
      el.style.transform = `scaleY(${scaleY.toFixed(3)})`;
    };

    const computeTarget = (now: number): { x: number; y: number } | null => {
      const curPhase = phaseRef.current;
      if (curPhase === 'idle') {
        return getElementCenter(noteRef.current);
      }

      if (curPhase === 'folding') {
        const elapsed = Math.min(1, (now - phaseChangedAtRef.current) / 1100);
        const noteC = getElementCenter(noteRef.current);
        const slipC = getElementCenter(slipRef.current);
        if (noteC && slipC && elapsed > 0.36) {
          const t = (elapsed - 0.36) / 0.64;
          return {
            x: noteC.x + (slipC.x - noteC.x) * t,
            y: noteC.y + (slipC.y - noteC.y) * t,
          };
        }
        return noteC ?? slipC;
      }

      if (curPhase === 'lidOpen' || curPhase === 'dropping') {
        return getElementCenter(slipRef.current) ?? getElementCenter(settledNoteRef.current);
      }

      return getElementCenter(settledNoteRef.current);
    };

    const eyeToScreen = (
      svgRect: DOMRect,
      svgPt: { x: number; y: number },
    ): { x: number; y: number } => ({
      x: svgRect.left + (svgPt.x / 296) * svgRect.width,
      y: svgRect.top + (svgPt.y / 232) * svgRect.height,
    });

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(8, now - lastTime));
      lastTime = now;

      if (!document.hidden && svgRef.current) {
        const svgRect = svgRef.current.getBoundingClientRect();
        if (svgRect.width > 0 && svgRect.height > 0) {
          const target = computeTarget(now);

          let wantL = { x: -1.1, y: -1.4 };
          let wantR = { x: -1.1, y: -1.4 };

          if (target) {
            const leftScreen = eyeToScreen(svgRect, LEFT_EYE_CENTER);
            const rightScreen = eyeToScreen(svgRect, RIGHT_EYE_CENTER);
            wantL = clampEyeOffset(target.x - leftScreen.x, target.y - leftScreen.y);
            wantR = clampEyeOffset(target.x - rightScreen.x, target.y - rightScreen.y);
          } else if (phaseRef.current === 'closing' || phaseRef.current === 'settled') {
            wantL = { x: -1.55, y: 0.95 };
            wantR = { x: -1.55, y: 0.95 };
          }

          // Seguimiento sereno y fluido sincronizado con la caída pausada
          const curPhase = phaseRef.current;
          const baseLerp =
            curPhase === 'dropping' ? 0.22 : curPhase === 'lidOpen' ? 0.15 : 0.11;
          const alpha = prefersReducedMotion ? 1 : 1 - Math.pow(1 - baseLerp, dt / 16.67);

          const c = curOffsetRef.current;
          c.lx += (wantL.x - c.lx) * alpha;
          c.ly += (wantL.y - c.ly) * alpha;
          c.rx += (wantR.x - c.rx) * alpha;
          c.ry += (wantR.y - c.ry) * alpha;

          setPupil(leftPupilRef.current, c.lx, c.ly);
          setPupil(rightPupilRef.current, c.rx, c.ry);

          // Parpadeo ocasional suave
          if (!prefersReducedMotion) {
            const bl = blinkRef.current;
            if (bl.startedAt === null && now >= bl.nextAt) {
              bl.startedAt = now;
            }

            if (bl.startedAt !== null) {
              const p = (now - bl.startedAt) / bl.duration;
              if (p >= 1) {
                bl.startedAt = null;
                bl.duration = 220;
                bl.nextAt = now + 3800 + Math.random() * 2400;
                setLid(leftLidRef.current, 0);
                setLid(rightLidRef.current, 0);
              } else {
                // Curva suave cerrar -> abrir (sinusoidal)
                const closeAmount = Math.sin(p * Math.PI);
                setLid(leftLidRef.current, closeAmount);
                setLid(rightLidRef.current, closeAmount);
              }
            }
          } else {
            setLid(leftLidRef.current, 0);
            setLid(rightLidRef.current, 0);
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      tick(performance.now());
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [
    isActive,
    phase,
    svgRef,
    leftPupilRef,
    rightPupilRef,
    leftLidRef,
    rightLidRef,
    noteRef,
    slipRef,
    settledNoteRef,
  ]);
}
