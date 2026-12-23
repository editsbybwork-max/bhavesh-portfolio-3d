import { useRef } from 'react';
import { ArrowDown, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';

export default function HeroEditorialStage() {
  const stageRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty('--px-back', `${(-nx * 24).toFixed(1)}px`);
    el.style.setProperty('--py-back', `${(-ny * 14).toFixed(1)}px`);
    el.style.setProperty('--px-front', `${(nx * 20).toFixed(1)}px`);
    el.style.setProperty('--py-front', `${(ny * 12).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--px-back', '0px');
    el.style.setProperty('--py-back', '0px');
    el.style.setProperty('--px-front', '0px');
    el.style.setProperty('--py-front', '0px');
  };

  return (
    <section
      id="top"
      className="hero-editorial"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="container">
        <div className="hero-hud-row">
          <span>[ REC ● 4K · 24FPS ]</span>
          <span>BHAVESH — VIDEO EDITOR</span>
        </div>

        <div ref={stageRef} className="hero-stage-center">
          <div className="hero-word-layer" aria-hidden="true">
            <h1 className="hero-giant-name">BHAVESH</h1>
          </div>

          <div className="hero-character-layer">
            <div className="hero-character-float">
              <img
                src="/bhavesh-bw-cutout.png"
                alt={SITE_INFO.portraitAlt}
                className="hero-character-img"
              />
            </div>
          </div>
        </div>

        <div className="hero-flank-meta">
          <div className="hero-flank-left">
            <p className="hero-tagline">{SITE_INFO.heroHeading}</p>
            <p className="hero-subline">{SITE_INFO.heroSubheading}</p>
            <div className="social-icon-row">
              <a
                href={SITE_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="Instagram"
                title="Instagram @trrimora"
              >
                <Instagram size={16} />
              </a>
              <a
                href={SITE_INFO.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="YouTube"
                title="YouTube @Trimora007"
              >
                <Youtube size={16} />
              </a>
              <a
                href={SITE_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div className="hero-flank-right">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
              }}
            >
              Presented By: Bhavesh. · {SITE_INFO.availability}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href="#work" className="btn-solid">
                <span>View My Work</span>
                <ArrowDown size={15} />
              </a>
              <a
                href={SITE_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <span>Follow {SITE_INFO.links.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-timeline-bar">
          <span className="timeline-playhead-line" aria-hidden="true" />
          <span>00:00:00:00 — TIMELINE READY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}
