import React from 'react';
import type { CardConfig } from '../../config/cardConfig';
import {
  CatFaceSticker,
  CrescentStarSticker,
  HeartSticker,
  PawTrailSticker,
  PostageStampSticker,
  RibbonBowSticker,
  SparkleIcon,
  YarnBallSticker,
} from '../CatIllustrations';
import { PolaroidCard } from '../PolaroidCard';

interface PageMichiCollageProps {
  config: CardConfig['michiCollage'];
}

export const PageMichiCollage: React.FC<PageMichiCollageProps> = ({ config }) => {
  return (
    <div className="page-michi">
      {/* Stickers en esquinas superiores */}
      <span
        className="cover-sticker sticker-float"
        style={{ top: '2px', left: '-2px', color: 'var(--pastel-peach)', opacity: 0.78 }}
        aria-hidden="true"
      >
        <PawTrailSticker size={30} />
      </span>
      <span
        className="cover-sticker sticker-sway"
        style={{ top: '4px', right: '0px', opacity: 0.9, rotate: '12deg' }}
        aria-hidden="true"
      >
        <RibbonBowSticker size={28} color="#F4BFD4" />
      </span>

      <header className="page-header">
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
        <p className="michi-tap-hint">{config.tapHint}</p>
      </header>

      <div className="michi-collage-grid">
        {/* Stickers en márgenes libres junto a la 3ra Polaroid */}
        <span
          className="cover-sticker sticker-sway"
          style={{ bottom: '86px', left: '4px', opacity: 0.92 }}
          aria-hidden="true"
        >
          <YarnBallSticker size={32} color="#A8E6CF" accent="#F5EFE6" />
        </span>
        <span
          className="cover-sticker sticker-float"
          style={{ bottom: '18px', left: '2px', opacity: 0.88 }}
          aria-hidden="true"
        >
          <CrescentStarSticker size={28} moonColor="#FCE8A6" starColor="#CDB4FF" />
        </span>
        <span
          className="cover-sticker sticker-pulse"
          style={{ bottom: '132px', left: '20px', color: 'var(--pastel-butter)' }}
          aria-hidden="true"
        >
          <SparkleIcon size={12} />
        </span>

        <span
          className="cover-sticker sticker-sway"
          style={{ bottom: '88px', right: '2px', opacity: 0.94, rotate: '8deg' }}
          aria-hidden="true"
        >
          <CatFaceSticker size={34} variant="gray" />
        </span>
        <span
          className="cover-sticker sticker-pulse"
          style={{ bottom: '128px', right: '14px', color: 'var(--pastel-peach)', rotate: '-14deg' }}
          aria-hidden="true"
        >
          <HeartSticker size={14} />
        </span>
        <span
          className="cover-sticker"
          style={{ bottom: '14px', right: '-2px', opacity: 0.88, transform: 'rotate(9deg)' }}
          aria-hidden="true"
        >
          <PostageStampSticker size={29} bgColor="#F5EFE6" inkColor="#C9878D" motif="heart" />
        </span>

        {config.photos.map((photo, index) => (
          <PolaroidCard
            key={photo.id}
            item={photo}
            flipBackHint={config.flipBackHint}
            slotClassName={`michi-slot-${index}`}
            clipColor={index === 2 ? '#FCE8A6' : undefined}
          />
        ))}
      </div>
    </div>
  );
};
