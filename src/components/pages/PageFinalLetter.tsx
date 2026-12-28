import React, { useState } from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { PawIcon, SleepingCatDoodle, SparkleIcon } from '../CatIllustrations';

interface PageFinalLetterProps {
  config: CardConfig['finalLetter'];
  onTriggerConfetti: () => void;
}

export const PageFinalLetter: React.FC<PageFinalLetterProps> = ({
  config,
  onTriggerConfetti,
}) => {
  const [celebrated, setCelebrated] = useState(false);

  const handleCelebrate = () => {
    setCelebrated(true);
    onTriggerConfetti();
  };

  return (
    <div className="page-letter">
      <header className="page-header">
        <div className="letter-header-doodle">
          <SleepingCatDoodle />
        </div>
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
      </header>

      <div
        className="letter-scroll-area"
        data-scrollable="true"
        tabIndex={0}
        aria-label="Carta de cumpleaños"
      >
        <p className="letter-salutation">{config.salutation}</p>

        {config.paragraphs.map((paragraph, index) => (
          <p key={index} className="letter-paragraph">
            {paragraph}
          </p>
        ))}

        <div className="letter-signoff">
          <p className="letter-closing">{config.closing}</p>
          <p className="letter-signature">{config.signature}</p>
        </div>

        <div className="letter-margin-paws" aria-hidden="true">
          <PawIcon size={13} />
          <SparkleIcon size={11} />
          <PawIcon size={13} />
        </div>

        <div className="letter-confetti-wrap">
          <button
            type="button"
            className="confetti-trigger-btn"
            onClick={handleCelebrate}
          >
            <SparkleIcon size={15} />
            <span>
              {celebrated ? config.confettiAfterLabel : config.confettiButtonLabel}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
