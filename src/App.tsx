import React, { useCallback, useEffect, useState } from 'react';
import { cardConfig } from './config/cardConfig';
import { Notebook } from './components/Notebook';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { ImageLightbox, type LightboxItem } from './components/ImageLightbox';
import { PageCover } from './components/pages/PageCover';
import { PageMichiCollage } from './components/pages/PageMichiCollage';
import { PageFriendCollage } from './components/pages/PageFriendCollage';
import { PagePositivityJar } from './components/pages/PagePositivityJar';
import { PageFinalLetter } from './components/pages/PageFinalLetter';

const AMBIENT_STARS = [
  { top: '8%', left: '12%', size: 3, delay: '0s' },
  { top: '16%', left: '84%', size: 4, delay: '1.1s' },
  { top: '28%', left: '6%', size: 2.5, delay: '2.3s' },
  { top: '42%', left: '93%', size: 3, delay: '0.6s' },
  { top: '64%', left: '8%', size: 3.5, delay: '1.9s' },
  { top: '76%', left: '89%', size: 2.5, delay: '2.8s' },
  { top: '88%', left: '16%', size: 3, delay: '0.4s' },
  { top: '92%', left: '78%', size: 4, delay: '1.5s' },
];

export const App: React.FC = () => {
  const [confettiBurst, setConfettiBurst] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    document.title = cardConfig.meta.pageTitle;
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxItem(null);
  }, []);

  const pages = [
    <PageCover
      key="cover"
      config={cardConfig.cover}
      swipeHint={cardConfig.navigation.swipeHint}
    />,
    <PageMichiCollage key="michi" config={cardConfig.michiCollage} />,
    <PageFriendCollage key="friend" config={cardConfig.friendCollage} />,
    <PagePositivityJar
      key="jar"
      config={cardConfig.positivityJar}
      isActive={currentPage === 3}
      onOpenLightbox={setLightboxItem}
    />,
    <PageFinalLetter
      key="letter"
      config={cardConfig.finalLetter}
      onOpenLightbox={setLightboxItem}
      onTriggerConfetti={() => setConfettiBurst((n) => n + 1)}
    />,
  ];

  return (
    <main className="app-shell">
      {/* Estrellitas suaves en el fondo nocturno exterior */}
      <div className="ambient-stars" aria-hidden="true">
        {AMBIENT_STARS.map((star, idx) => (
          <span
            key={idx}
            className="ambient-star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <Notebook
        pages={pages}
        pageAriaLabels={cardConfig.navigation.pageAriaLabels}
        prevAriaLabel={cardConfig.navigation.prevAriaLabel}
        nextAriaLabel={cardConfig.navigation.nextAriaLabel}
        swipeDisabled={lightboxItem !== null}
        onPageChange={setCurrentPage}
      />

      <ImageLightbox
        item={lightboxItem}
        labels={cardConfig.lightbox}
        onClose={handleCloseLightbox}
      />

      <ConfettiCanvas burstKey={confettiBurst} />
    </main>
  );
};

export default App;
