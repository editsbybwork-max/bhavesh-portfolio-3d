import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, MessageCircle, X } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';

export default function VideoTheaterModal({
  video,
  playlist = [],
  onClose,
  onSelectVideo,
}) {
  const currentIdx = playlist.findIndex((item) => item.id === video?.id);

  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < playlist.length - 1;

  useEffect(() => {
    if (!video) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) {
        onSelectVideo(playlist[currentIdx - 1], playlist);
      }
      if (e.key === 'ArrowRight' && hasNext) {
        onSelectVideo(playlist[currentIdx + 1], playlist);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [video, hasPrev, hasNext, currentIdx, playlist, onClose, onSelectVideo]);

  if (!video) return null;

  return (
    <div
      className="theater-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="liquid-glass liquid-glass-strong theater-dialog">
        <div className="theater-header">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <span className="tag-pill">{video.niche}</span>
            <span className="tag-pill">{video.length}</span>
            <h3
              style={{
                margin: 0,
                fontSize: '1.1rem',
                fontWeight: 600,
                letterSpacing: '-0.02em',
              }}
            >
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            id="theater-close-btn"
            className="theme-toggle-btn"
            onClick={onClose}
            aria-label="Close video player"
          >
            <X size={18} />
          </button>
        </div>

        <div className="theater-frame-wrap">
          <iframe
            key={video.previewUrl}
            src={video.previewUrl}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        </div>

        <div className="theater-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="glass-capsule"
              disabled={!hasPrev}
              style={{
                height: 38,
                padding: '0 14px',
                cursor: hasPrev ? 'pointer' : 'not-allowed',
                opacity: hasPrev ? 1 : 0.4,
                color: 'var(--text-primary)',
              }}
              onClick={() =>
                hasPrev && onSelectVideo(playlist[currentIdx - 1], playlist)
              }
            >
              <ChevronLeft size={16} />
              <span>Prev</span>
            </button>

            <button
              type="button"
              className="glass-capsule"
              disabled={!hasNext}
              style={{
                height: 38,
                padding: '0 14px',
                cursor: hasNext ? 'pointer' : 'not-allowed',
                opacity: hasNext ? 1 : 0.4,
                color: 'var(--text-primary)',
              }}
              onClick={() =>
                hasNext && onSelectVideo(playlist[currentIdx + 1], playlist)
              }
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <a
              href={video.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-capsule"
              style={{ height: 38, padding: '0 14px', fontSize: '0.84rem' }}
            >
              <ExternalLink size={14} />
              <span>Open in Drive</span>
            </a>

            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn-primary"
              style={{ height: 38, padding: '0 16px', fontSize: '0.84rem' }}
            >
              <MessageCircle size={15} />
              <span>Request Similar Edit</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
