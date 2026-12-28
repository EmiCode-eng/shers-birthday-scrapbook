import React from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { CoverCatMoonCake, PawIcon, SparkleIcon } from '../CatIllustrations';

interface PageCoverProps {
  config: CardConfig['cover'];
  swipeHint: string;
}

export const PageCover: React.FC<PageCoverProps> = ({ config, swipeHint }) => {
  return (
    <div className="page-cover">
      {/* Cinta washi decorativa en esquina superior */}
      <span
        className="washi-tape washi-mint"
        style={{ top: '-6px', right: '14px', width: '70px', transform: 'rotate(16deg)' }}
        aria-hidden="true"
      />
      <span
        className="washi-tape washi-peach"
        style={{ bottom: '46px', left: '-12px', width: '56px', transform: 'rotate(-24deg)' }}
        aria-hidden="true"
      />

      {/* Pegatinas suaves repartidas */}
      <span
        className="cover-sticker svg-sparkle-pulse"
        style={{ top: '54px', left: '10px', color: 'var(--pastel-butter)' }}
        aria-hidden="true"
      >
        <SparkleIcon size={15} />
      </span>
      <span
        className="cover-sticker"
        style={{ top: '112px', right: '10px', color: 'var(--pastel-rose)', transform: 'rotate(18deg)' }}
        aria-hidden="true"
      >
        <PawIcon size={17} />
      </span>
      <span
        className="cover-sticker"
        style={{ bottom: '92px', right: '18px', color: 'var(--pastel-mint)' }}
        aria-hidden="true"
      >
        <SparkleIcon size={13} />
      </span>

      <div className="cover-title-group">
        <span className="cover-badge">
          <SparkleIcon size={11} />
          {config.badge}
        </span>
        <h1 className="cover-title">{config.title}</h1>
        <p className="cover-subtitle">{config.subtitle}</p>
      </div>

      <div className="cover-hero">
        <CoverCatMoonCake />
      </div>

      <div className="cover-footer">
        <p className="cover-footer-note">{config.footerNote}</p>
        <span className="swipe-cue-pill" aria-hidden="true">
          {swipeHint}
        </span>
      </div>

      {/* Esquina inferior derecha suavemente doblada como pista visual */}
      <div className="page-curl-cue" aria-hidden="true" />
    </div>
  );
};
