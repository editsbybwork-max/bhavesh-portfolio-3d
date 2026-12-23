import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FEATURED_VIDEOS } from '../data/portfolioData';

export default function FeaturedSpatialCarousel({ onSelectVideo }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState({});

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_VIDEOS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + FEATURED_VIDEOS.length) % FEATURED_VIDEOS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % FEATURED_VIDEOS.length);
  };

  return (
    <section
      className="section-block"
      aria-label="Featured videos"
      style={{ paddingTop: 48, paddingBottom: 64 }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: 28 }}>
          <div>
            <p className="section-eyebrow">FEATURED REELS</p>
            <h2 className="section-title">Spatial Showcase.</h2>
          </div>
          <p className="section-subcopy">
            Swipe or click any frame in 3D space to launch the theater player.
          </p>
        </div>

        <div className="spatial-carousel-stage">
          <div className="spatial-track">
            {FEATURED_VIDEOS.map((video, index) => {
              const total = FEATURED_VIDEOS.length;
              let offset = index - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const translateX = offset * 245;
              const translateZ = isCenter ? 70 : -110 * absOffset;
              const rotateY = offset * -18;
              const scale = isCenter ? 1 : Math.max(0.76, 1 - absOffset * 0.14);
              const opacity = absOffset > 1 ? 0.35 : isCenter ? 1 : 0.72;
              const thumbUrl = `https://drive.google.com/thumbnail?id=${video.driveId}&sz=w800`;
              const imgFailed = Boolean(failedImages[video.id]);

              return (
                <article
                  key={video.id}
                  className="liquid-glass spatial-slide"
                  style={{
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    zIndex: 10 - absOffset,
                    opacity,
                    filter: isCenter ? 'none' : 'brightness(0.78)',
                  }}
                  onClick={() => {
                    if (isCenter) {
                      onSelectVideo(video, FEATURED_VIDEOS);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                >
                  <div className="spatial-slide-media">
                    {!imgFailed ? (
                      <img
                        src={thumbUrl}
                        alt={video.title}
                        className="spatial-slide-thumb"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [video.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="spatial-slide-fallback">
                        <span className="tag-pill" style={{ width: 'fit-content' }}>
                          {video.niche}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            opacity: 0.65,
                          }}
                        >
                          FEATURED 0{index + 1}
                        </span>
                      </div>
                    )}
                    <div className="spatial-slide-scrim" />
                    <div className="spatial-slide-content">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <span
                          className="tag-pill"
                          style={{
                            background: 'rgba(15, 17, 24, 0.56)',
                            color: '#f5f5f7',
                            borderColor: 'rgba(255,255,255,0.22)',
                          }}
                        >
                          {video.niche}
                        </span>
                        <span
                          className="tag-pill"
                          style={{
                            background: 'rgba(15, 17, 24, 0.56)',
                            color: '#f5f5f7',
                            borderColor: 'rgba(255,255,255,0.22)',
                          }}
                        >
                          {video.length}
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                        }}
                      >
                        <span className="play-glass-orb" aria-hidden="true">
                          <Play size={22} fill="currentColor" />
                        </span>
                      </div>

                      <div>
                        <h3
                          style={{
                            margin: 0,
                            fontSize: '1.14rem',
                            fontWeight: 600,
                            lineHeight: 1.3,
                            letterSpacing: '-0.02em',
                          }}
                        >
                          {video.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              id="featured-prev-btn"
              className="glass-capsule"
              style={{ width: 40, height: 40, justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
              onClick={handlePrev}
              aria-label="Previous featured video"
            >
              <ChevronLeft size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingInline: 8 }}>
              {FEATURED_VIDEOS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select featured video ${idx + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              id="featured-next-btn"
              className="glass-capsule"
              style={{ width: 40, height: 40, justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
              onClick={handleNext}
              aria-label="Next featured video"
            >
              <ChevronRight size={18} />
            </button>

            <button
              type="button"
              id="featured-rotation-toggle"
              className="glass-capsule"
              style={{
                height: 40,
                padding: '0 16px',
                fontSize: '0.82rem',
                fontWeight: 500,
                cursor: 'pointer',
                color: 'var(--text-primary)',
              }}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>
                {isPaused ? 'Resume video rotation' : 'Pause video rotation'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
