import React, { useEffect, useRef, useState } from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { downloadAsset } from '../../utils/downloadAsset';
import {
  CheckIcon,
  CrescentStarSticker,
  DownloadIcon,
  HeartSticker,
  MarginCatDoodle,
  PaperClipSticker,
  PawIcon,
  PostageStampSticker,
  RibbonBowSticker,
  SleepingCatDoodle,
  SparkleIcon,
  YarnBallSticker,
  ZoomIcon,
} from '../CatIllustrations';
import type { LightboxItem } from '../ImageLightbox';

interface PageFinalLetterProps {
  config: CardConfig['finalLetter'];
  onOpenLightbox: (item: LightboxItem) => void;
  onTriggerConfetti: () => void;
}

export const PageFinalLetter: React.FC<PageFinalLetterProps> = ({
  config,
  onOpenLightbox,
  onTriggerConfetti,
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleOpenLetter = () => {
    onOpenLightbox({
      src: config.letterImage.src,
      alt: config.letterImage.alt,
      title: config.letterImage.lightboxTitle,
    });
  };

  const handleDownloadAndCelebrate = () => {
    // 1. Descarga directa de la carta escaneada
    void downloadAsset(config.letterImage.src, config.downloadFilename);
    // 2. Ráfaga festiva y pausada de confeti pastel
    onTriggerConfetti();

    setDownloaded(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setDownloaded(false);
    }, 3200);
  };

  return (
    <div className="page-letter">
      {/* Stickers en esquinas superiores */}
      <span
        className="cover-sticker sticker-float"
        style={{ top: '2px', left: '-2px', opacity: 0.9 }}
        aria-hidden="true"
      >
        <CrescentStarSticker size={28} moonColor="#FCE8A6" starColor="#CDB4FF" />
      </span>
      <span
        className="cover-sticker sticker-sway"
        style={{ top: '0px', right: '-2px', opacity: 0.9, rotate: '8deg' }}
        aria-hidden="true"
      >
        <PostageStampSticker size={29} bgColor="#F5EFE6" inkColor="#C9878D" motif="heart" />
      </span>

      <header className="page-header">
        <div className="letter-header-doodle">
          <SleepingCatDoodle />
        </div>
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
      </header>

      {/* Carta escaneada en hoja morada clara, inclinada y sujeta con washi menta y mantequilla */}
      <div className="letter-sheet-stage">
        <span
          className="cover-sticker svg-sparkle-pulse"
          style={{ top: '12px', right: '6px', color: 'var(--pastel-butter)' }}
          aria-hidden="true"
        >
          <SparkleIcon size={15} />
        </span>
        <span
          className="cover-sticker sticker-sway"
          style={{ top: '24%', right: '-4px', opacity: 0.92, rotate: '16deg' }}
          aria-hidden="true"
        >
          <RibbonBowSticker size={26} color="#A8E6CF" />
        </span>
        <span
          className="cover-sticker"
          style={{ top: '44%', left: '-4px', color: 'var(--pastel-mint)', transform: 'rotate(-16deg)' }}
          aria-hidden="true"
        >
          <PawIcon size={14} />
        </span>
        <span
          className="cover-sticker sticker-pulse"
          style={{ bottom: '40%', right: '0px', color: 'var(--pastel-peach)', rotate: '-12deg' }}
          aria-hidden="true"
        >
          <HeartSticker size={14} />
        </span>
        <span
          className="cover-sticker sticker-float"
          style={{ bottom: '28px', right: '2px', opacity: 0.9 }}
          aria-hidden="true"
        >
          <YarnBallSticker size={27} color="#CDB4FF" accent="#EAE5DF" />
        </span>

        <button
          type="button"
          className="letter-sheet-btn"
          onClick={handleOpenLetter}
          aria-label={`${config.letterImage.alt}. ${config.enlargeHint}`}
        >
          {/* Cintas washi menta, mantequilla y durazno + clip pastel */}
          <span className="washi-tape washi-mint letter-tape-top-left" aria-hidden="true" />
          <span className="washi-tape washi-butter letter-tape-top-right" aria-hidden="true" />
          <span className="washi-tape washi-peach letter-tape-bottom-right" aria-hidden="true" />
          <span className="letter-clip" aria-hidden="true">
            <PaperClipSticker size={26} color="#FCE8A6" />
          </span>

          <span className="letter-paper-frame">
            <img
              src={config.letterImage.src}
              alt={config.letterImage.alt}
              className="letter-scan-img"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          </span>
        </button>

        {/* Michi carbón/gris pequeñito en el margen inferior */}
        <div className="letter-margin-cat" aria-hidden="true">
          <MarginCatDoodle />
        </div>

        <button
          type="button"
          className="letter-zoom-hint-btn"
          onClick={handleOpenLetter}
        >
          <ZoomIcon size={14} />
          <span>{config.enlargeHint}</span>
        </button>
      </div>

      {/* Acción dual: descarga directa de la carta + confeti pastel */}
      <div className="letter-confetti-wrap">
        <span
          className="cover-sticker svg-sparkle-pulse"
          style={{ left: '14px', bottom: '16px', color: 'var(--pastel-butter)' }}
          aria-hidden="true"
        >
          <SparkleIcon size={12} />
        </span>
        <button
          type="button"
          className={`download-letter-btn ${downloaded ? 'is-downloaded' : ''}`}
          onClick={handleDownloadAndCelebrate}
        >
          {downloaded ? <CheckIcon size={15} /> : <DownloadIcon size={15} />}
          <span>
            {downloaded ? config.downloadedButtonLabel : config.downloadButtonLabel}
          </span>
        </button>
        <span
          className="cover-sticker sticker-pulse"
          style={{ right: '14px', bottom: '16px', color: 'var(--pastel-rose)' }}
          aria-hidden="true"
        >
          <HeartSticker size={12} />
        </span>
      </div>
    </div>
  );
};
