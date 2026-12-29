import React from 'react';
import type { CardConfig, StickyIconKind } from '../../config/cardConfig';
import {
  CatFaceSticker,
  HeartSticker,
  MoonIcon,
  PaperClipSticker,
  PawIcon,
  PawTrailSticker,
  PeekingCatDoodle,
  RibbonBowSticker,
  SparkleIcon,
  SpeechDoodleSticker,
  YarnBallSticker,
} from '../CatIllustrations';

interface PageFriendCollageProps {
  config: CardConfig['friendCollage'];
}

const StickyCornerIcon: React.FC<{ kind: StickyIconKind }> = ({ kind }) => {
  if (kind === 'moon') return <MoonIcon size={12} />;
  if (kind === 'sparkle') return <SparkleIcon size={12} />;
  return <PawIcon size={12} />;
};

export const PageFriendCollage: React.FC<PageFriendCollageProps> = ({ config }) => {
  return (
    <div className="page-friend">
      {/* Stickers en esquinas superiores */}
      <span
        className="cover-sticker sticker-sway"
        style={{ top: '2px', left: '-2px', opacity: 0.9, rotate: '-14deg' }}
        aria-hidden="true"
      >
        <RibbonBowSticker size={28} color="#FFB5A7" />
      </span>
      <span
        className="cover-sticker svg-sparkle-pulse"
        style={{ top: '6px', right: '6px', color: 'var(--pastel-mint)' }}
        aria-hidden="true"
      >
        <SparkleIcon size={14} />
      </span>

      <header className="page-header">
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
      </header>

      <div className="friend-stage">
        {/* Foto protagónica de la cumpleañera + 4ta foto del michi cómplice */}
        <div className="friend-photos-row">
          <div className="hero-photo-frame">
            <PeekingCatDoodle className="friend-peeking-cat" />
            <span className="washi-tape washi-lavender hero-tape-left" aria-hidden="true" />
            <span className="washi-tape washi-mint hero-tape-right" aria-hidden="true" />

            <div className="hero-photo-inner">
              <img
                src={config.friendPhoto.src}
                alt={config.friendPhoto.alt}
                style={{ objectPosition: config.friendPhoto.objectPosition ?? '50% 35%' }}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>
            <span className="hero-photo-caption">{config.friendPhoto.caption}</span>
          </div>

          <div className="sidekick-photo-frame">
            <span className="washi-tape washi-butter sidekick-tape" aria-hidden="true" />
            <span className="sidekick-clip" aria-hidden="true">
              <PaperClipSticker size={23} color="#A8E6CF" />
            </span>
            <div className="sidekick-photo-inner">
              <img
                src={config.catPhoto.src}
                alt={config.catPhoto.alt}
                style={{ objectPosition: config.catPhoto.objectPosition ?? '50% 42%' }}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>
            <span className="sidekick-photo-caption">{config.catPhoto.caption}</span>
          </div>

          <span
            className="cover-sticker sticker-float"
            style={{ top: '-8px', right: '4px', opacity: 0.92, rotate: '8deg' }}
            aria-hidden="true"
          >
            <SpeechDoodleSticker size={39} label="purr" bgColor="#FBF3D5" inkColor="#2C2438" />
          </span>
          <span
            className="cover-sticker svg-sparkle-pulse"
            style={{ top: '34px', right: '10px', color: 'var(--pastel-butter)' }}
            aria-hidden="true"
          >
            <SparkleIcon size={15} />
          </span>
          <span
            className="cover-sticker sticker-pulse"
            style={{ bottom: '40px', left: '-2px', color: 'var(--pastel-rose)', rotate: '-16deg' }}
            aria-hidden="true"
          >
            <HeartSticker size={15} />
          </span>
          <span
            className="cover-sticker"
            style={{ bottom: '0px', left: '-2px', color: 'var(--pastel-lavender)', opacity: 0.72 }}
            aria-hidden="true"
          >
            <PawTrailSticker size={26} />
          </span>
        </div>

        {/* Notas adhesivas pastel con bromas internas y acentos SVG minimalistas */}
        <div className="sticky-notes-grid">
          {config.stickyNotes.map((note) => (
            <div
              key={note.id}
              className="sticky-note"
              data-tone={note.tone}
              style={{ ['--note-rot' as string]: `${note.rotation}deg` }}
            >
              <span>{note.text}</span>
              {note.icon && (
                <span className="sticky-note-icon" aria-hidden="true">
                  <StickyCornerIcon kind={note.icon} />
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Stickers pequeños en los laterales de la tercera nota */}
        <span
          className="cover-sticker sticker-sway"
          style={{ bottom: '4px', left: '-2px', opacity: 0.9 }}
          aria-hidden="true"
        >
          <CatFaceSticker size={28} variant="black" />
        </span>
        <span
          className="cover-sticker sticker-float"
          style={{ bottom: '4px', right: '0px', opacity: 0.9 }}
          aria-hidden="true"
        >
          <YarnBallSticker size={27} color="#CDB4FF" accent="#EAE5DF" />
        </span>
      </div>
    </div>
  );
};
