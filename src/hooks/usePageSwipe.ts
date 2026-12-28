import { useCallback, useRef, useState } from 'react';
import type React from 'react';

export interface DragState {
  direction: 'next' | 'prev';
  /** Progreso normalizado de 0 (reposo) a 1 (página girada por completo) */
  progress: number;
}

interface UsePageSwipeOptions {
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
  disabled?: boolean;
}

const DEADZONE_PX = 12;
const HORIZONTAL_RATIO = 1.4;
const COMMIT_PROGRESS = 0.24;
const COMMIT_VELOCITY = 0.42; // px / ms

export function usePageSwipe({
  currentPage,
  totalPages,
  onNext,
  onPrev,
  disabled = false,
}: UsePageSwipeOptions) {
  const [dragState, setDragState] = useState<DragState | null>(null);

  const gestureRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    startTime: number;
    lastX: number;
    lastTime: number;
    width: number;
    lock: 'pending' | 'horizontal' | 'vertical';
    direction: 'next' | 'prev' | null;
    progress: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
    lastTime: 0,
    width: 360,
    lock: 'pending',
    direction: null,
    progress: 0,
  });

  const resetGesture = useCallback(() => {
    gestureRef.current.active = false;
    gestureRef.current.pointerId = null;
    gestureRef.current.lock = 'pending';
    gestureRef.current.direction = null;
    gestureRef.current.progress = 0;
    setDragState(null);
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (disabled) return;
      // Solo botón principal en mouse; cualquier toque principal en táctil
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const rect = e.currentTarget.getBoundingClientRect();
      gestureRef.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        lastX: e.clientX,
        lastTime: performance.now(),
        width: Math.max(rect.width, 240),
        lock: 'pending',
        direction: null,
        progress: 0,
      };
    },
    [disabled],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const g = gestureRef.current;
      if (!g.active || g.pointerId !== e.pointerId || g.lock === 'vertical') {
        return;
      }

      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (g.lock === 'pending') {
        if (Math.hypot(absX, absY) < DEADZONE_PX) {
          return;
        }

        // Exigir un gesto claramente horizontal para no interferir con scroll vertical
        if (absX > absY * HORIZONTAL_RATIO) {
          const dir: 'next' | 'prev' = dx < 0 ? 'next' : 'prev';
          const canGoNext = dir === 'next' && currentPage < totalPages - 1;
          const canGoPrev = dir === 'prev' && currentPage > 0;

          if (!canGoNext && !canGoPrev) {
            g.lock = 'vertical';
            return;
          }

          g.lock = 'horizontal';
          g.direction = dir;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Algunos navegadores no permiten capturar en ciertos elementos
          }
        } else {
          g.lock = 'vertical';
          return;
        }
      }

      if (g.lock === 'horizontal' && g.direction) {
        const travel = g.direction === 'next' ? -dx : dx;
        const clamped = Math.max(0, Math.min(1, travel / (g.width * 0.82)));
        g.progress = clamped;
        g.lastX = e.clientX;
        g.lastTime = performance.now();

        setDragState({
          direction: g.direction,
          progress: clamped,
        });
      }
    },
    [currentPage, totalPages],
  );

  const finishGesture = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const g = gestureRef.current;
      if (!g.active || g.pointerId !== e.pointerId) return;

      if (g.lock === 'horizontal' && g.direction) {
        const elapsed = Math.max(16, performance.now() - g.startTime);
        const totalDx = Math.abs(e.clientX - g.startX);
        const velocity = totalDx / elapsed;
        const shouldCommit =
          g.progress >= COMMIT_PROGRESS ||
          (g.progress >= 0.08 && velocity >= COMMIT_VELOCITY);

        const committedDir = g.direction;
        resetGesture();

        if (shouldCommit) {
          if (committedDir === 'next') onNext();
          else onPrev();
        }
      } else {
        resetGesture();
      }
    },
    [onNext, onPrev, resetGesture],
  );

  return {
    dragState,
    bindSwipe: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishGesture,
      onPointerCancel: finishGesture,
    },
  };
}
