import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { useCatEyeTracking, type EyeTrackingPhase } from '../../hooks/useCatEyeTracking';
import {
  CatFaceSticker,
  CrescentStarSticker,
  FoldedNoteSvg,
  HeartSticker,
  PaperClipSticker,
  PawTrailSticker,
  PositivityJarSvg,
  PostageStampSticker,
  ReplayIcon,
  SparkleIcon,
  YarnBallSticker,
  ZoomIcon,
} from '../CatIllustrations';
import type { LightboxItem } from '../ImageLightbox';

interface PagePositivityJarProps {
  config: CardConfig['positivityJar'];
  isActive: boolean;
  onOpenLightbox: (item: LightboxItem) => void;
}

export const PagePositivityJar: React.FC<PagePositivityJarProps> = ({
  config,
  isActive,
  onOpenLightbox,
}) => {
  const [phase, setPhase] = useState<EyeTrackingPhase>('idle');
  const [dropDistancePx, setDropDistancePx] = useState(195);

  const timersRef = useRef<number[]>([]);
  const noteRef = useRef<HTMLButtonElement | null>(null);
  const slipRef = useRef<HTMLDivElement | null>(null);
  const jarWrapRef = useRef<HTMLButtonElement | null>(null);

  // Refs dedicadas para el seguimiento ocular a 60fps sin re-renders
  const svgRef = useRef<SVGSVGElement | null>(null);
  const leftPupilRef = useRef<SVGGElement | null>(null);
  const rightPupilRef = useRef<SVGGElement | null>(null);
  const leftLidRef = useRef<SVGRectElement | null>(null);
  const rightLidRef = useRef<SVGRectElement | null>(null);
  const settledNoteRef = useRef<SVGGElement | null>(null);

  useCatEyeTracking({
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
  });

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const openNoteLightbox = () => {
    onOpenLightbox({
      src: config.noteImage.src,
      alt: config.noteImage.alt,
      title: config.noteImage.lightboxTitle,
    });
  };

  const handleSaveNote = () => {
    if (phase !== 'idle') return;
    clearTimers();

    // Calcular distancia exacta desde el papelito doblado hasta el fondo del frasco
    if (slipRef.current && jarWrapRef.current) {
      const slipRect = slipRef.current.getBoundingClientRect();
      const jarRect = jarWrapRef.current.getBoundingClientRect();
      const targetY = jarRect.top + jarRect.height * 0.78;
      const computed = Math.max(115, Math.round(targetY - slipRect.top));
      setDropDistancePx(computed);
    }

    // Secuencia pausada y delicada sincronizada con la mirada del michi:
    // doblar (1100ms) -> abrir corcho (750ms) -> caer con rebote (1300ms) -> cerrar y brillar (950ms)
    setPhase('folding');
    timersRef.current.push(
      window.setTimeout(() => setPhase('lidOpen'), 1100),
      window.setTimeout(() => setPhase('dropping'), 1850),
      window.setTimeout(() => setPhase('closing'), 3150),
      window.setTimeout(() => setPhase('settled'), 4100),
    );
  };

  const handleReplay = () => {
    clearTimers();
    setPhase('idle');
  };

  const isAnimating =
    phase === 'folding' ||
    phase === 'lidOpen' ||
    phase === 'dropping' ||
    phase === 'closing';
  const isLidOpen = phase === 'lidOpen' || phase === 'dropping';
  const isNoteSettled = phase === 'closing' || phase === 'settled';
  const isSettled = phase === 'settled';

  const slipClass = [
    'folded-slip',
    phase === 'folding' ? 'is-folding' : '',
    phase === 'lidOpen' ? 'is-lid-open' : '',
    phase === 'dropping' ? 'is-dropping' : '',
    isNoteSettled ? 'is-settled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="page-jar">
      {/* Stickers suaves distribuidos en esquinas y márgenes */}
      <span
        className="cover-sticker sticker-float"
        style={{ top: '0px', left: '-4px', opacity: 0.9 }}
        aria-hidden="true"
      >
        <CrescentStarSticker size={29} moonColor="#FCE8A6" starColor="#CDB4FF" />
      </span>
      <span
        className="cover-sticker sticker-sway"
        style={{ top: '-2px', right: '-2px', opacity: 0.88, rotate: '10deg' }}
        aria-hidden="true"
      >
        <PostageStampSticker size={28} bgColor="#F5EFE6" inkColor="#6FA892" motif="star" />
      </span>

      <header className="page-header">
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
      </header>

      <div className={`jar-stage ${isSettled ? 'is-settled' : ''}`}>
        {/* Stickers discretos alrededor del frasco */}
        <span
          className="cover-sticker"
          style={{ bottom: '110px', left: '-2px', color: 'var(--pastel-lavender)', opacity: 0.72 }}
          aria-hidden="true"
        >
          <PawTrailSticker size={28} />
        </span>
        <span
          className="cover-sticker svg-sparkle-pulse"
          style={{ bottom: '158px', left: '12px', color: 'var(--pastel-mint)' }}
          aria-hidden="true"
        >
          <SparkleIcon size={13} />
        </span>
        <span
          className="cover-sticker sticker-pulse"
          style={{ bottom: '146px', right: '10px', color: 'var(--pastel-rose)', rotate: '16deg' }}
          aria-hidden="true"
        >
          <HeartSticker size={14} />
        </span>
        <span
          className="cover-sticker svg-sparkle-pulse"
          style={{ bottom: '118px', right: '4px', color: 'var(--pastel-butter)' }}
          aria-hidden="true"
        >
          <SparkleIcon size={12} />
        </span>
        <span
          className="cover-sticker sticker-sway"
          style={{ bottom: '4px', left: '0px', opacity: 0.86 }}
          aria-hidden="true"
        >
          <YarnBallSticker size={27} color="#FFB5A7" accent="#F5EFE6" />
        </span>
        <span
          className="cover-sticker sticker-float"
          style={{ bottom: '4px', right: '0px', opacity: 0.88, rotate: '6deg' }}
          aria-hidden="true"
        >
          <CatFaceSticker size={28} variant="black" />
        </span>

        {/* Zona superior: Nota #1 escaneada flotante + botón */}
        <div className={`jar-top-zone ${isSettled ? 'is-collapsed' : ''}`}>
          <button
            ref={noteRef}
            type="button"
            className={`scanned-note-btn ${
              phase === 'folding'
                ? 'phase-folding'
                : phase !== 'idle'
                  ? 'phase-hidden'
                  : ''
            }`}
            onClick={openNoteLightbox}
            disabled={phase !== 'idle'}
            aria-label={`${config.noteNumber}. ${config.enlargeHint}`}
          >
            <span className="washi-tape washi-mint scanned-note-tape" aria-hidden="true" />
            <span className="scanned-note-clip" aria-hidden="true">
              <PaperClipSticker size={24} color="#CDB4FF" />
            </span>
            <span className="scanned-note-meta">
              <span className="floating-note-num">{config.noteNumber}</span>
              <span className="floating-note-date">{config.noteDate}</span>
            </span>
            <span className="scanned-note-media">
              <img
                src={config.noteImage.src}
                alt={config.noteImage.alt}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </span>
            <span className="scanned-note-zoom-pill" aria-hidden="true">
              <ZoomIcon size={12} />
              <span>{config.enlargeHint}</span>
            </span>
          </button>

          {/* Papelito doblado que realiza la caída al frasco */}
          <div
            ref={slipRef}
            className={slipClass}
            style={{ ['--drop-y' as string]: `${dropDistancePx}px` }}
            aria-hidden="true"
          >
            <FoldedNoteSvg />
          </div>

          {!isSettled && (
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
        </div>

        {/* Frasco transparente ilustrado + michi gris atigrado que sigue la nota */}
        <div className="jar-visual-zone">
          <button
            ref={jarWrapRef}
            type="button"
            className={`jar-svg-button ${isSettled ? 'is-clickable' : ''}`}
            onClick={() => {
              if (isSettled) openNoteLightbox();
            }}
            disabled={!isSettled}
            aria-label={
              isSettled
                ? `${config.noteNumber} guardada dentro del frasco. ${config.reopenHint}`
                : `${config.jarLabel} esperando la primera nota`
            }
          >
            <PositivityJarSvg
              label={config.jarLabel}
              isLidOpen={isLidOpen}
              isNoteSettled={isNoteSettled}
              svgRef={svgRef}
              leftPupilRef={leftPupilRef}
              rightPupilRef={rightPupilRef}
              leftLidRef={leftLidRef}
              rightLidRef={rightLidRef}
              settledNoteRef={settledNoteRef}
            />
          </button>
        </div>

        {/* Mensaje puente DEBAJO del frasco tras guardar la primera nota */}
        <div
          className={`jar-bridge-below ${isSettled ? 'is-visible' : ''}`}
          aria-live="polite"
        >
          <p className="jar-bridge-quote">“{config.bridgeMessage}”</p>
          <p className="jar-reopen-hint">
            <ZoomIcon size={13} />
            <span>{config.reopenHint}</span>
          </p>
          <button
            type="button"
            className="jar-replay-btn"
            onClick={handleReplay}
          >
            <ReplayIcon size={12} />
            <span>{config.replayLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
