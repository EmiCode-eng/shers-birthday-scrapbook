import React, { useState } from 'react';
import type { PolaroidConfig } from '../config/cardConfig';
import { PaperClipSticker, PawIcon, ReplayIcon } from './CatIllustrations';

interface PolaroidCardProps {
  item: PolaroidConfig;
  flipBackHint: string;
  slotClassName?: string;
  clipColor?: string;
}

export const PolaroidCard: React.FC<PolaroidCardProps> = ({
  item,
  flipBackHint,
  slotClassName = '',
  clipColor,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleToggle = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <button
      type="button"
      className={`polaroid-btn ${slotClassName} ${isFlipped ? 'is-flipped' : ''}`}
      style={{ ['--card-rot' as string]: `${item.rotation}deg` }}
      onClick={handleToggle}
      aria-pressed={isFlipped}
      aria-label={
        isFlipped
          ? `${item.caption}: ${item.backMessage}. ${flipBackHint}`
          : `${item.caption}. Toca para ver el mensaje detrás de la foto`
      }
    >
      <span className={`washi-tape washi-${item.tapeTone} polaroid-tape`} aria-hidden="true" />
      {clipColor && (
        <span className="polaroid-clip" aria-hidden="true">
          <PaperClipSticker size={25} color={clipColor} />
        </span>
      )}

      <span className="polaroid-inner">
        {/* Frente: Foto Polaroid */}
        <span className="polaroid-face polaroid-front" data-tone={item.frameTone}>
          <span className="polaroid-photo-wrap">
            <img
              src={item.src}
              alt={item.alt}
              className="polaroid-photo"
              style={{ objectPosition: item.objectPosition ?? '50% 40%' }}
              loading="eager"
              decoding="async"
              draggable={false}
            />
          </span>
          <span className="polaroid-caption">{item.caption}</span>
        </span>

        {/* Reverso: Mensaje divertido del michi */}
        <span className="polaroid-face polaroid-back" data-tone={item.frameTone}>
          <span className="polaroid-back-paw">
            <PawIcon size={16} />
          </span>
          <span className="polaroid-back-msg">{item.backMessage}</span>
          <span>
            <span className="polaroid-back-sig">{item.backSignature}</span>
            <span className="polaroid-flip-cue">
              <ReplayIcon size={10} />
              <span>{flipBackHint}</span>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
};
