import React from 'react';
import type { CardConfig } from '../../config/cardConfig';
import { PolaroidCard } from '../PolaroidCard';

interface PageMichiCollageProps {
  config: CardConfig['michiCollage'];
}

export const PageMichiCollage: React.FC<PageMichiCollageProps> = ({ config }) => {
  return (
    <div className="page-michi">
      <header className="page-header">
        <p className="page-kicker">{config.kicker}</p>
        <h2 className="page-title">{config.title}</h2>
        <p className="michi-tap-hint">{config.tapHint}</p>
      </header>

      <div className="michi-collage-grid">
        {config.photos.map((photo, index) => (
          <PolaroidCard
            key={photo.id}
            item={photo}
            flipBackHint={config.flipBackHint}
            slotClassName={`michi-slot-${index}`}
          />
        ))}
      </div>
    </div>
  );
};
