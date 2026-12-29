import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePageSwipe } from '../hooks/usePageSwipe';
import { ArrowIcon, PawIcon } from './CatIllustrations';

interface NotebookProps {
  pages: React.ReactNode[];
  pageAriaLabels: string[];
  prevAriaLabel: string;
  nextAriaLabel: string;
  /** Cuando un modal interno está abierto se desactiva el swipe horizontal */
  swipeDisabled?: boolean;
  onPageChange?: (pageIndex: number) => void;
}

const TURN_MS = 1160;

export const Notebook: React.FC<NotebookProps> = ({
  pages,
  pageAriaLabels,
  prevAriaLabel,
  nextAriaLabel,
  swipeDisabled = false,
  onPageChange,
}) => {
  const totalPages = pages.length;
  const [currentPage, setCurrentPage] = useState(0);
  const [turningIndex, setTurningIndex] = useState<number | null>(null);
  const turnTimerRef = useRef<number | null>(null);

  const scheduleTurnClear = useCallback((sheetIdx: number) => {
    setTurningIndex(sheetIdx);
    if (turnTimerRef.current !== null) {
      window.clearTimeout(turnTimerRef.current);
    }
    turnTimerRef.current = window.setTimeout(() => {
      setTurningIndex(null);
    }, TURN_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current !== null) {
        window.clearTimeout(turnTimerRef.current);
      }
    };
  }, []);

  const goToPage = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, target));
      if (clamped === currentPage) return;

      // Mantener visible la hoja que se está girando durante toda la transición
      const movingSheet = clamped > currentPage ? currentPage : clamped;
      scheduleTurnClear(movingSheet);
      setCurrentPage(clamped);
      onPageChange?.(clamped);
    },
    [currentPage, totalPages, scheduleTurnClear, onPageChange],
  );

  const handleNext = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const handlePrev = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  // Navegación por teclado en escritorio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (swipeDisabled) return;
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, swipeDisabled]);

  const { dragState, bindSwipe } = usePageSwipe({
    currentPage,
    totalPages,
    onNext: handleNext,
    onPrev: handlePrev,
    disabled: swipeDisabled,
  });

  return (
    <div className="notebook-wrapper">
      <div
        className="book-stage"
        {...bindSwipe}
        role="region"
        aria-roledescription="libreta interactiva"
        aria-label={`Página ${currentPage + 1} de ${totalPages}`}
      >
        <div className="book-frame">
          {/* Lomo encuadernado a la izquierda */}
          <div className="book-spine-accent" aria-hidden="true" />

          {pages.map((pageContent, idx) => {
            const isDraggingNext =
              dragState?.direction === 'next' && idx === currentPage;
            const isDraggingPrev =
              dragState?.direction === 'prev' && idx === currentPage - 1;
            const isBeingDragged = isDraggingNext || isDraggingPrev;

            const isTurned = idx < currentPage;
            const isActive = idx === currentPage;
            const isTurning = idx === turningIndex || isBeingDragged;

            // Ángulo 3D anclado al lomo izquierdo
            let angleDeg = isTurned ? -180 : 0;
            if (isDraggingNext && dragState) {
              angleDeg = -180 * dragState.progress;
            } else if (isDraggingPrev && dragState) {
              angleDeg = -180 * (1 - dragState.progress);
            }

            // Z-index: la hoja activa y la que gira siempre por encima de las de abajo
            let zIndex = totalPages - idx;
            if (isBeingDragged) {
              zIndex = 30;
            } else if (idx === turningIndex) {
              zIndex = 25;
            } else if (isActive) {
              zIndex = 20;
            }

            // Sombra proyectada sobre la página inmediatamente debajo al girar la superior
            let underShadowOpacity = 0;
            if (dragState?.direction === 'next' && idx === currentPage + 1) {
              underShadowOpacity = 0.55 * (1 - dragState.progress);
            } else if (dragState?.direction === 'prev' && idx === currentPage) {
              underShadowOpacity = 0.55 * dragState.progress;
            } else if (idx > currentPage) {
              underShadowOpacity = 0.14;
            }

            // Ocultar hojas ya completamente volteadas para evitar conflictos táctiles en iOS
            const hideTurned =
              isTurned && !isDraggingPrev && idx !== turningIndex;

            const sheetClasses = [
              'book-sheet',
              isActive ? 'is-active' : '',
              isTurning ? 'is-turning' : '',
              isBeingDragged ? 'is-dragging' : '',
              hideTurned ? 'is-hidden-turned' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <section
                key={idx}
                className={sheetClasses}
                style={{
                  zIndex,
                  transform: `rotateY(${angleDeg}deg)`,
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
                aria-hidden={!isActive}
              >
                <div className="sheet-face sheet-front dot-grid-surface">
                  {pageContent}
                  <div
                    className="sheet-under-shadow"
                    style={{ opacity: underShadowOpacity }}
                    aria-hidden="true"
                  />
                </div>
                <div className="sheet-face sheet-back" aria-hidden="true">
                  <div className="sheet-back-watermark">
                    <PawIcon size={44} />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Barra inferior discreta: flechas accesibles + progreso con huellitas */}
      <nav className="book-nav" aria-label="Navegación de páginas">
        <button
          type="button"
          className="nav-arrow-btn"
          onClick={handlePrev}
          disabled={currentPage === 0}
          aria-label={prevAriaLabel}
        >
          <ArrowIcon direction="left" />
        </button>

        <div className="nav-paws" role="tablist" aria-label="Progreso de páginas">
          {pages.map((_, idx) => {
            const isCurrent = idx === currentPage;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={pageAriaLabels[idx] ?? `Ir a página ${idx + 1}`}
                data-page={idx}
                className={`nav-paw-btn ${isCurrent ? 'is-current' : ''}`}
                onClick={() => goToPage(idx)}
              >
                <PawIcon size={isCurrent ? 20 : 16} />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="nav-arrow-btn"
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          aria-label={nextAriaLabel}
        >
          <ArrowIcon direction="right" />
        </button>
      </nav>
    </div>
  );
};
