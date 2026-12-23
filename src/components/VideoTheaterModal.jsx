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
      className="theater-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="theater-box">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span className="mini-tag">{video.niche}</span>
            <span className="mini-tag">{video.length}</span>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            id="theater-close-btn"
            className="mobile-menu-trigger"
            style={{ display: 'inline-flex' }}
            onClick={onClose}
            aria-label="Close video player"
          >
            <X size={17} />
          </button>
        </div>

        <div className="theater-video-wrap">
          <iframe
            key={video.previewUrl}
            src={video.previewUrl}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn-outline"
              disabled={!hasPrev}
              style={{
                height: 36,
                padding: '0 14px',
                opacity: hasPrev ? 1 : 0.4,
              }}
              onClick={() =>
                hasPrev && onSelectVideo(playlist[currentIdx - 1], playlist)
              }
            >
              <ChevronLeft size={15} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              disabled={!hasNext}
              style={{
                height: 36,
                padding: '0 14px',
                opacity: hasNext ? 1 : 0.4,
              }}
              onClick={() =>
                hasNext && onSelectVideo(playlist[currentIdx + 1], playlist)
              }
            >
              <span>Next</span>
              <ChevronRight size={15} />
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <a
              href={video.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ height: 36, padding: '0 14px', fontSize: '0.82rem' }}
            >
              <ExternalLink size={14} />
              <span>Open in Drive</span>
            </a>
            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid"
              style={{ height: 36, padding: '0 16px', fontSize: '0.82rem' }}
            >
              <MessageCircle size={14} />
              <span>Request Similar Edit</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
