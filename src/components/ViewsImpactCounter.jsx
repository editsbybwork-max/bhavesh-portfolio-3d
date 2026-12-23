import { useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw, TrendingUp } from 'lucide-react';

const MILESTONES = [
  '50M+ TOTAL VIEWS DELIVERED',
  '25M+ REELS & SHORTS REACH',
  '15M+ TALKING HEAD EDITS',
  '10M+ COMMERCIAL & YOUTUBE VIEWS',
];

export default function ViewsImpactCounter() {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [viewsCount, setViewsCount] = useState(0);
  const [editsCount, setEditsCount] = useState(0);
  const [retentionCount, setRetentionCount] = useState(0);
  const [milestoneIdx, setMilestoneIdx] = useState(0);

  const runCountUp = () => {
    const start = performance.now();
    const duration = 1800;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setViewsCount(Math.round(eased * 50));
      setEditsCount(Math.round(eased * 42));
      setRetentionCount(Math.round(eased * 82));
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };
    window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          runCountUp();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMilestoneIdx((prev) => (prev + 1) % MILESTONES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section ref={sectionRef} className="section-wrap perf-section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="views-showcase-card">
          <div className="views-top-bar">
            <div className="views-pill-live">
              <Eye size={14} />
              <span key={milestoneIdx} className="reaction-pop-text">
                {MILESTONES[milestoneIdx]}
              </span>
            </div>

            <button
              type="button"
              className="btn-outline"
              style={{ height: 34, padding: '0 12px', fontSize: '0.78rem' }}
              onClick={runCountUp}
              aria-label="Replay views counter animation"
            >
              <RotateCcw size={13} />
              <span>Replay Counter</span>
            </button>
          </div>

          <div className="views-hero-grid">
            <div>
              <p className="eyebrow-label">PROVEN REACH &amp; IMPACT</p>
              <div className="views-giant-number">
                <span>{viewsCount}M+</span>
                <span className="views-plus-tag">VIEWS</span>
              </div>
              <p className="section-desc" style={{ marginTop: 10 }}>
                Over 50 Million+ organic views generated across Reels, YouTube
                videos, and brand commercials through sharp hooks and story-led
                pacing.
              </p>
            </div>

            <div className="views-spark-panel" aria-hidden="true">
              <div className="spark-header">
                <TrendingUp size={15} />
                <span>RETENTION CURVE · +50M REACH</span>
              </div>
              <svg
                viewBox="0 0 320 110"
                className={`spark-svg ${hasAnimated ? 'animate' : ''}`}
              >
                <defs>
                  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 8 92 C 55 86, 80 72, 120 68 C 165 64, 185 36, 235 28 C 265 23, 288 14, 312 10 L 312 104 L 8 104 Z"
                  fill="url(#sparkFill)"
                />
                <path
                  className="spark-line-path"
                  d="M 8 92 C 55 86, 80 72, 120 68 C 165 64, 185 36, 235 28 C 265 23, 288 14, 312 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle className="spark-end-dot" cx="312" cy="10" r="5" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className="views-metrics-strip">
            <div className="views-metric-box contrast">
              <strong>{viewsCount}M+</strong>
              <span>Total Client Views</span>
            </div>
            <div className="views-metric-box">
              <strong>{editsCount}+</strong>
              <span>Published Edits</span>
            </div>
            <div className="views-metric-box">
              <strong>{retentionCount}%</strong>
              <span>Avg. Hook Retention</span>
            </div>
            <div className="views-metric-box contrast">
              <strong>4K / 24FPS</strong>
              <span>Cinema Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
