import { useEffect, useState } from 'react';
import { Film, Pause, Play } from 'lucide-react';
import { FEATURED_VIDEOS } from '../data/portfolioData';

export default function LaptopWorkShowcase({ onSelectVideo }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState({});

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_VIDEOS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="section-wrap perf-section"
      aria-label="Featured videos"
      style={{ paddingBottom: 32 }}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow-label">FEATURED REELS · STUDIO MONITOR</p>
            <h2 className="section-heading">Made to hold your attention.</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 12,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  background: '#0a0a0c',
                  border: '1px solid rgba(255,255,255,0.28)',
                }}
              />
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  background: '#f5f5f7',
                }}
              />
              <span>Aa Manrope · 24FPS</span>
            </div>

            <button
              type="button"
              id="featured-rotation-toggle"
              className="btn-outline"
              style={{ height: 34, padding: '0 14px', fontSize: '0.8rem' }}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? <Play size={13} /> : <Pause size={13} />}
              <span>{isPaused ? 'Resume' : 'Pause'}</span>
            </button>
          </div>
        </div>

        {/* 3D Tilted Studio Display / Laptop Frame (Image 2 Panel 2) */}
        <div className="laptop-stage">
          <div className="laptop-frame">
            <div className="laptop-screen">
              <div className="laptop-topbar">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.14em',
                    color: 'var(--text-muted)',
                  }}
                >
                  CONCEPT // FEATURED REELS ({FEATURED_VIDEOS.length})
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  TAP ANY FRAME TO PLAY
                </span>
              </div>

              <div className="featured-grid-4">
                {FEATURED_VIDEOS.map((video, idx) => {
                  const thumbFailed = Boolean(failedThumbs[video.id]);
                  const isActive = idx === activeIndex;
                  return (
                    <article
                      key={video.id}
                      className={`featured-reel-card ${
                        isActive ? 'active' : ''
                      }`}
                      onClick={() => {
                        setActiveIndex(idx);
                        onSelectVideo(video, FEATURED_VIDEOS);
                      }}
                    >
                      <div className="reel-thumb-box">
                        {!thumbFailed ? (
                          <img
                            src={`https://drive.google.com/thumbnail?id=${video.driveId}&sz=w600`}
                            alt={video.title}
                            className="reel-thumb-img"
                            loading="lazy"
                            onError={() =>
                              setFailedThumbs((prev) => ({
                                ...prev,
                                [video.id]: true,
                              }))
                            }
                          />
                        ) : (
                          <div
                            style={{
                              width: '100%',
                              height: '100%',
                              display: 'grid',
                              placeItems: 'center',
                              color: 'rgba(255,255,255,0.45)',
                            }}
                          >
                            <Film size={28} />
                          </div>
                        )}
                        <div className="reel-play-badge">
                          <span className="play-pill-circle" aria-hidden="true">
                            <Play size={16} fill="currentColor" />
                          </span>
                        </div>
                      </div>

                      <div style={{ padding: '12px 12px 14px' }}>
                        <h3
                          style={{
                            margin: '0 0 8px',
                            fontSize: '0.88rem',
                            fontWeight: 700,
                            lineHeight: 1.3,
                          }}
                        >
                          {video.title}
                        </h3>
                        <div className="tag-row">
                          <span className="mini-tag">{video.niche}</span>
                          <span className="mini-tag">{video.length}</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="laptop-base-lip" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
