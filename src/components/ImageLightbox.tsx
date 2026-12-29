import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CardConfig } from '../config/cardConfig';
import { CloseIcon } from './CatIllustrations';

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
}

interface ImageLightboxProps {
  item: LightboxItem | null;
  labels: CardConfig['lightbox'];
  onClose: () => void;
}

interface Point {
  x: number;
  y: number;
}

interface TransformState {
  scale: number;
  tx: number;
  ty: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const DOUBLE_TAP_SCALE = 2.4;
const DOUBLE_TAP_MS = 290;

const INITIAL_TRANSFORM: TransformState = { scale: 1, tx: 0, ty: 0 };

function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/**
 * Visor ampliado a pantalla completa montado vía React Portal (escapa preserve-3d).
 * Soporta pinch-to-zoom con dos dedos, paneo táctil/mouse, doble toque, rueda y botones +/-.
 */
export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  item,
  labels,
  onClose,
}) => {
  const [transform, setTransform] = useState<TransformState>(INITIAL_TRANSFORM);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const transformRef = useRef<TransformState>(INITIAL_TRANSFORM);
  transformRef.current = transform;

  const pointersRef = useRef<Map<number, Point>>(new Map());
  const pinchStartRef = useRef<{
    dist: number;
    mid: Point;
    startScale: number;
    startTx: number;
    startTy: number;
  } | null>(null);
  const panStartRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startTx: number;
    startTy: number;
    moved: boolean;
  } | null>(null);
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  const clampTransform = useCallback((nextScale: number, rawTx: number, rawTy: number): TransformState => {
    const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
    if (scale <= 1.01) {
      return { scale: 1, tx: 0, ty: 0 };
    }

    const vp = viewportRef.current;
    const img = imgRef.current;
    if (!vp || !img) {
      return { scale, tx: rawTx, ty: rawTy };
    }

    const vpRect = vp.getBoundingClientRect();
    // Base render size before transform (offsetWidth/Height ignores CSS scale)
    const baseW = img.offsetWidth || vpRect.width;
    const baseH = img.offsetHeight || vpRect.height;

    const maxOffsetX = Math.max(0, (baseW * scale - vpRect.width) / 2 + 24);
    const maxOffsetY = Math.max(0, (baseH * scale - vpRect.height) / 2 + 24);

    return {
      scale,
      tx: Math.max(-maxOffsetX, Math.min(maxOffsetX, rawTx)),
      ty: Math.max(-maxOffsetY, Math.min(maxOffsetY, rawTy)),
    };
  }, []);

  const zoomToPoint = useCallback(
    (targetScale: number, clientX?: number, clientY?: number) => {
      const vp = viewportRef.current;
      const cur = transformRef.current;
      const clampedScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));

      if (!vp || clientX === undefined || clientY === undefined) {
        const ratio = clampedScale / cur.scale;
        setTransform(clampTransform(clampedScale, cur.tx * ratio, cur.ty * ratio));
        return;
      }

      const rect = vp.getBoundingClientRect();
      const px = clientX - (rect.left + rect.width / 2);
      const py = clientY - (rect.top + rect.height / 2);
      const ratio = clampedScale / cur.scale;
      const nextTx = px - (px - cur.tx) * ratio;
      const nextTy = py - (py - cur.ty) * ratio;

      setTransform(clampTransform(clampedScale, nextTx, nextTy));
    },
    [clampTransform],
  );

  // Reiniciar estado, enfocar botón Cerrar y escuchar Escape al abrir
  useEffect(() => {
    if (!item) return;

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setTransform(INITIAL_TRANSFORM);
    pointersRef.current.clear();
    pinchStartRef.current = null;
    panStartRef.current = null;
    lastTapRef.current = null;

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomToPoint(transformRef.current.scale + 0.45);
      } else if (e.key === '-') {
        e.preventDefault();
        zoomToPoint(transformRef.current.scale - 0.45);
      } else if (e.key === '0') {
        e.preventDefault();
        setTransform(INITIAL_TRANSFORM);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      prevFocusRef.current?.focus?.();
    };
  }, [item, onClose, zoomToPoint]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignorar si no es capturable
    }

    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const count = pointersRef.current.size;

    if (count === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const cur = transformRef.current;
      pinchStartRef.current = {
        dist: Math.max(12, distance(p1, p2)),
        mid: midpoint(p1, p2),
        startScale: cur.scale,
        startTx: cur.tx,
        startTy: cur.ty,
      };
      panStartRef.current = null;
      setIsDragging(true);
    } else if (count === 1) {
      const cur = transformRef.current;
      panStartRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTx: cur.tx,
        startTy: cur.ty,
        moved: false,
      };
      if (cur.scale > 1.01) {
        setIsDragging(true);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!pointersRef.current.has(e.pointerId)) return;

    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const count = pointersRef.current.size;

    if (count === 2 && pinchStartRef.current && viewportRef.current) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const ps = pinchStartRef.current;
      const curDist = distance(p1, p2);
      const curMid = midpoint(p1, p2);

      const nextScale = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, ps.startScale * (curDist / ps.dist)),
      );
      const rect = viewportRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const startMidX = ps.mid.x - centerX;
      const startMidY = ps.mid.y - centerY;
      const curMidX = curMid.x - centerX;
      const curMidY = curMid.y - centerY;

      const ratio = nextScale / ps.startScale;
      const nextTx = curMidX - (startMidX - ps.startTx) * ratio;
      const nextTy = curMidY - (startMidY - ps.startTy) * ratio;

      setTransform(clampTransform(nextScale, nextTx, nextTy));
      return;
    }

    if (count === 1 && panStartRef.current && panStartRef.current.pointerId === e.pointerId) {
      const dx = e.clientX - panStartRef.current.startX;
      const dy = e.clientY - panStartRef.current.startY;
      if (Math.hypot(dx, dy) > 6) {
        panStartRef.current.moved = true;
      }

      const cur = transformRef.current;
      if (cur.scale > 1.01) {
        setTransform(
          clampTransform(
            cur.scale,
            panStartRef.current.startTx + dx,
            panStartRef.current.startTy + dy,
          ),
        );
      }
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const panSnapshot = panStartRef.current;
    const wasSingleTap =
      pointersRef.current.size === 1 &&
      panSnapshot &&
      panSnapshot.pointerId === e.pointerId &&
      !panSnapshot.moved;

    pointersRef.current.delete(e.pointerId);

    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }

    if (pointersRef.current.size === 1) {
      // Transición limpia de 2 dedos -> 1 dedo para seguir moviendo sin saltos
      const [remainingId, remainingPt] = Array.from(pointersRef.current.entries())[0];
      const cur = transformRef.current;
      panStartRef.current = {
        pointerId: remainingId,
        startX: remainingPt.x,
        startY: remainingPt.y,
        startTx: cur.tx,
        startTy: cur.ty,
        moved: true,
      };
      return;
    }

    panStartRef.current = null;
    setIsDragging(false);

    if (wasSingleTap) {
      const now = performance.now();
      const prev = lastTapRef.current;
      if (
        prev &&
        now - prev.time < DOUBLE_TAP_MS &&
        Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 36
      ) {
        lastTapRef.current = null;
        const target = transformRef.current.scale > 1.25 ? 1 : DOUBLE_TAP_SCALE;
        zoomToPoint(target, e.clientX, e.clientY);
        return;
      }

      lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };

      // Tocar fuera de la imagen cuando está a 1x cierra el visor cómodamente
      if (e.target === viewportRef.current && transformRef.current.scale <= 1.01) {
        onClose();
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const delta = e.deltaY < 0 ? 0.28 : -0.28;
    zoomToPoint(transformRef.current.scale + delta, e.clientX, e.clientY);
  };

  if (!item) return null;

  const zoomPercent = Math.round(transform.scale * 100);
  const chromeDimmed = transform.scale > 1.35;

  return createPortal(
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Barra superior con título y botón cerrar */}
      <div className={`lightbox-header ${chromeDimmed ? 'is-subtle' : ''}`}>
        <span className="lightbox-title">{item.title}</span>
        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label={labels.closeLabel}
        >
          <CloseIcon size={14} />
          <span>{labels.closeLabel}</span>
        </button>
      </div>

      {/* Área táctil de zoom y paneo */}
      <div
        ref={viewportRef}
        className={`lightbox-viewport ${transform.scale > 1.01 ? 'is-zoomed' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onWheel={handleWheel}
      >
        <img
          ref={imgRef}
          src={item.src}
          alt={item.alt}
          draggable={false}
          className={`lightbox-image ${isDragging ? 'is-dragging' : ''}`}
          style={{
            transform: `translate3d(${transform.tx}px, ${transform.ty}px, 0) scale(${transform.scale})`,
          }}
        />
      </div>

      {/* Pista suave + barra de controles de zoom */}
      <div className="lightbox-footer">
        <p className={`lightbox-hint ${chromeDimmed ? 'is-hidden' : ''}`}>
          {labels.pinchHint}
        </p>

        <div className="lightbox-toolbar" role="group" aria-label="Controles de zoom">
          <button
            type="button"
            className="lightbox-tool-btn"
            onClick={() => zoomToPoint(transform.scale - 0.5)}
            disabled={transform.scale <= MIN_SCALE + 0.01}
            aria-label={labels.zoomOutLabel}
          >
            −
          </button>

          <button
            type="button"
            className="lightbox-tool-btn is-percent"
            onClick={() => setTransform(INITIAL_TRANSFORM)}
            aria-label={`${labels.resetZoomLabel} (${zoomPercent}%)`}
          >
            {zoomPercent}%
          </button>

          <button
            type="button"
            className="lightbox-tool-btn"
            onClick={() => zoomToPoint(transform.scale + 0.5)}
            disabled={transform.scale >= MAX_SCALE - 0.01}
            aria-label={labels.zoomInLabel}
          >
            +
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};
