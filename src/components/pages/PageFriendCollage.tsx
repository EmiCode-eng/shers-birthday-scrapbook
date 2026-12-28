import React from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { PeekingCatDoodle, SparkleIcon } from '../CatIllustrations';

interface PageFriendCollageProps {
  config: CardConfig['friendCollage'];
}

export const PageFriendCollage: React.FC<PageFriendCollageProps> = ({ config }) => {
  return (
    <div className="page-friend">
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
            className="cover-sticker svg-sparkle-pulse"
            style={{ top: '2px', right: '10px', color: 'var(--pastel-butter)' }}
            aria-hidden="true"
          >
            <SparkleIcon size={16} />
          </span>
        </div>

        {/* Notas adhesivas pastel con bromas internas y detalles apreciados */}
        <div className="sticky-notes-grid">
          {config.stickyNotes.map((note) => (
            <div
              key={note.id}
              className="sticky-note"
              data-tone={note.tone}
              style={{ ['--note-rot' as string]: `${note.rotation}deg` }}
            >
              {note.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
