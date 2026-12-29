import React from 'react';
import type { CardConfig } from '../../config/cardConfig';
import {
  ArrowIcon,
  CatFaceSticker,
  CoverCatMoonCake,
  CrescentStarSticker,
  HeartSticker,
  PawIcon,
  PostageStampSticker,
  RibbonBowSticker,
  SparkleIcon,
  SpeechDoodleSticker,
  YarnBallSticker,
} from '../CatIllustrations';

interface PageCoverProps {
  config: CardConfig['cover'];
  swipeHint: string;
}

export const PageCover: React.FC<PageCoverProps> = ({ config, swipeHint }) => {
  return (
    <div className="page-cover">
      {/* Cintas washi decorativas en esquinas opuestas */}
      <span
        className="washi-tape washi-mint"
        style={{ top: '-10px', right: '-4px', width: '64px', transform: 'rotate(20deg)' }}
        aria-hidden="true"
      />
      <span
        className="washi-tape washi-peach"
        style={{ bottom: '46px', left: '-12px', width: '56px', transform: 'rotate(-24deg)' }}
        aria-hidden="true"
      />

      {/* Pegatinas SVG repartidas en márgenes sin estorbar texto ni la ilustración */}
      <span
        className="cover-sticker sticker-sway"
        style={{ top: '-4px', left: '-4px', rotate: '-10deg' }}
        aria-hidden="true"
      >
        <PostageStampSticker size={30} bgColor="#F5EFE6" inkColor="#9C84C9" motif="paw" />
      </span>
      <span
        className="cover-sticker svg-sparkle-pulse"
        style={{ top: '52px', left: '6px', color: 'var(--pastel-butter)' }}
        aria-hidden="true"
      >
        <SparkleIcon size={14} />
      </span>
      <span
        className="cover-sticker sticker-float"
        style={{ top: '76px', right: '-2px' }}
        aria-hidden="true"
      >
        <CrescentStarSticker size={28} moonColor="#FCE8A6" starColor="#A8E6CF" />
      </span>
      <span
        className="cover-sticker"
        style={{ top: '124px', right: '8px', color: 'var(--pastel-rose)', transform: 'rotate(18deg)' }}
        aria-hidden="true"
      >
        <PawIcon size={15} />
      </span>
      <span
        className="cover-sticker sticker-sway"
        style={{ top: '44%', left: '-4px', opacity: 0.9 }}
        aria-hidden="true"
      >
        <CatFaceSticker size={31} variant="black" />
      </span>
      <span
        className="cover-sticker sticker-float"
        style={{ top: '41%', right: '-4px', rotate: '8deg', opacity: 0.92 }}
        aria-hidden="true"
      >
        <SpeechDoodleSticker size={40} label="miau" bgColor="#F5EFE6" inkColor="#2C2438" />
      </span>
      <span
        className="cover-sticker sticker-sway"
        style={{ bottom: '86px', left: '2px', opacity: 0.9 }}
        aria-hidden="true"
      >
        <YarnBallSticker size={30} color="#CDB4FF" accent="#EAE5DF" />
      </span>
      <span
        className="cover-sticker svg-sparkle-pulse"
        style={{ bottom: '108px', right: '14px', color: 'var(--pastel-mint)' }}
        aria-hidden="true"
      >
        <SparkleIcon size={13} />
      </span>
      <span
        className="cover-sticker sticker-pulse"
        style={{ bottom: '74px', right: '12px', color: 'var(--pastel-peach)', rotate: '14deg' }}
        aria-hidden="true"
      >
        <HeartSticker size={15} />
      </span>
      <span
        className="cover-sticker"
        style={{ bottom: '16px', left: '14px', opacity: 0.86, transform: 'rotate(-12deg)' }}
        aria-hidden="true"
      >
        <RibbonBowSticker size={26} color="#F4BFD4" />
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
          <span>{swipeHint}</span>
          <ArrowIcon direction="left" size={14} />
        </span>
      </div>

      {/* Esquina inferior derecha suavemente doblada como pista visual */}
      <div className="page-curl-cue" aria-hidden="true" />
    </div>
  );
};
