import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { FoldedNoteSvg, PositivityJarSvg, SparkleIcon } from '../CatIllustrations';

type JarPhase = 'idle' | 'folding' | 'lidOpen' | 'dropping' | 'closing' | 'settled';

interface PagePositivityJarProps {
  config: CardConfig['positivityJar'];
  onModalToggle?: (isOpen: boolean) => void;
}

export const PagePositivityJar: React.FC<PagePositivityJarProps> = ({
  config,
  onModalToggle,
}) => {
  const [phase, setPhase] = useState<JarPhase>('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dropDistancePx, setDropDistancePx] = useState(200);

  const timersRef = useRef<number[]>([]);
  const slipRef = useRef<HTMLDivElement | null>(null);
  const jarWrapRef = useRef<HTMLButtonElement | null>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const setModal = useCallback(
    (open: boolean) => {
      setIsModalOpen(open);
      onModalToggle?.(open);
    },
    [onModalToggle],
  );

  const handleSaveNote = () => {
    if (phase !== 'idle') return;
    clearTimers();

    // Calcular distancia exacta desde el papelito doblado hasta el fondo del frasco
    if (slipRef.current && jarWrapRef.current) {
      const slipRect = slipRef.current.getBoundingClientRect();
      const jarRect = jarWrapRef.current.getBoundingClientRect();
      const targetY = jarRect.top + jarRect.height * 0.78;
      const computed = Math.max(120, Math.round(targetY - slipRect.top));
      setDropDistancePx(computed);
    }

    // Secuencia tranquila en 4 pasos: doblar -> abrir corcho -> caer con rebote -> cerrar y brillar
    setPhase('folding');
    timersRef.current.push(
      window.setTimeout(() => setPhase('lidOpen'), 600),
      window.setTimeout(() => setPhase('dropping'), 1020),
      window.setTimeout(() => setPhase('closing'), 1780),
      window.setTimeout(() => setPhase('settled'), 2240),
    );
  };

  const handleReplay = () => {
    clearTimers();
    setModal(false);
    setPhase('idle');
  };

  const handleJarClick = () => {
    if (phase === 'settled') {
      setModal(true);
    }
  };

  const isAnimating =
    phase === 'folding' ||
    phase === 'lidOpen' ||
    phase === 'dropping' ||
    phase === 'closing';
  const isLidOpen = phase === 'lidOpen' || phase === 'dropping';
  const isNoteSettled = phase === 'closing' || phase === 'settled';

  const slipClass = [
    'folded-slip',
    phase === 'folding' ? 'is-folding' : '',
    phase === 'lidOpen' ? 'is-lid-open' : '',
    phase === 'dropping' ? 'is-dropping' : '',
    phase === 'closing' || phase === 'settled' ? 'is-settled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="page-jar">
      <header className="page-header">
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
      </header>

      <div className="jar-stage">
        {/* Parte superior: Nota #1 flotante + botón o mensaje puente */}
        <div className="jar-top-zone">
          {/* Nota #1 desplegada */}
          <div
            className={`floating-note ${
              phase === 'folding'
                ? 'phase-folding'
                : phase !== 'idle'
                  ? 'phase-hidden'
                  : ''
            }`}
            aria-hidden={phase !== 'idle'}
          >
            <div className="floating-note-head">
              <span className="floating-note-num">{config.noteNumber}</span>
              <span className="floating-note-date">{config.noteDate}</span>
            </div>
            <p className="floating-note-text">{config.noteText}</p>
          </div>

          {/* Papelito doblado que realiza la caída al frasco */}
          <div
            ref={slipRef}
            className={slipClass}
            style={{ ['--drop-y' as string]: `${dropDistancePx}px` }}
            aria-hidden="true"
          >
            <FoldedNoteSvg />
          </div>

          {/* Botón centrado debajo de la nota */}
          {phase !== 'settled' && (
            <button
              type="button"
              className="jar-save-btn"
              onClick={handleSaveNote}
              disabled={isAnimating}
            >
              <SparkleIcon size={14} />
              <span>{isAnimating ? config.savingLabel : config.saveButtonLabel}</span>
            </button>
          )}

          {/* Mensaje puente tras guardar la primera nota */}
          <div
            className={`jar-bridge-wrap ${phase === 'settled' ? 'is-visible' : ''}`}
            aria-live="polite"
          >
            <p className="jar-bridge-quote">“{config.bridgeMessage}”</p>
            <p className="jar-reopen-hint">{config.reopenHint}</p>
            <button
              type="button"
              className="jar-replay-btn"
              onClick={handleReplay}
            >
              ↺ {config.replayLabel}
            </button>
          </div>
        </div>

        {/* Parte inferior: Frasco transparente ilustrado + gatito sentado */}
        <div className="jar-visual-zone">
          <button
            ref={jarWrapRef}
            type="button"
            className={`jar-svg-button ${phase === 'settled' ? 'is-clickable' : ''}`}
            onClick={handleJarClick}
            disabled={phase !== 'settled'}
            aria-label={
              phase === 'settled'
                ? `${config.noteNumber} dentro del frasco. Toca para volver a leerla`
                : `${config.jarLabel} esperando la primera nota`
            }
          >
            <PositivityJarSvg
              label={config.jarLabel}
              isLidOpen={isLidOpen}
              isNoteSettled={isNoteSettled}
            />
          </button>
        </div>
      </div>

      {/* Modal para releer Nota #1 en cualquier momento */}
      {isModalOpen && (
        <div
          className="jar-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={config.modalTitle}
          onClick={() => setModal(false)}
        >
          <div
            className="jar-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="floating-note-head">
              <span className="floating-note-num">{config.noteNumber}</span>
              <span className="floating-note-date">{config.noteDate}</span>
            </div>
            <p className="floating-note-text" style={{ fontSize: '1.22rem' }}>
              {config.noteText}
            </p>
            <button
              type="button"
              className="jar-modal-close"
              onClick={() => setModal(false)}
            >
              {config.closeModalLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
