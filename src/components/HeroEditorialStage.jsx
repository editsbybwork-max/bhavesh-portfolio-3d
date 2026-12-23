import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import BhaveshRigAvatar from './BhaveshRigAvatar';

const CHARACTER_MODES = [
  { id: 'hello', bubble: 'Hello! 👋 Ready to edit?' },
  { id: 'welcome', bubble: 'Welcome to my portfolio! 🎬' },
  { id: 'working', bubble: 'On client work right now 💻' },
  { id: 'editing', bubble: 'Cutting reels frame by frame ✂️' },
  { id: 'sleeping', bubble: 'Rendering 4K overnight... 😴' },
];

export default function HeroEditorialStage() {
  const stageRef = useRef(null);
  const [modeIndex, setModeIndex] = useState(0);

  // Calm, relaxed 6.5s interval per character animation state
  useEffect(() => {
    const timer = window.setInterval(() => {
      setModeIndex((prev) => (prev + 1) % CHARACTER_MODES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentMode = CHARACTER_MODES[modeIndex];

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty('--px-front', `${(nx * 16).toFixed(1)}px`);
    el.style.setProperty('--py-front', `${(ny * 8).toFixed(1)}px`);
    el.style.setProperty('--tilt-y', `${(nx * 11).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${(-ny * 6).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--px-front', '0px');
    el.style.setProperty('--py-front', '0px');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-x', '0deg');
  };

  return (
    <section
      id="top"
      className="hero-editorial"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-bg-stage" aria-hidden="true">
        <div className="hero-bg-beam beam-left" />
        <div className="hero-bg-beam beam-right" />
        <div className="hero-bg-floor-grid" />
        <span className="hero-bg-orb orb-1" />
        <span className="hero-bg-orb orb-2" />
        <span className="hero-bg-orb orb-3" />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-hud-row">
          <span>[ REC ● 4K · 24FPS ]</span>
          <span>VIDEO EDITOR PORTFOLIO</span>
        </div>

        <div ref={stageRef} className="hero-stage-center">
          <div className="hero-character-layer">
            <div className={`hero-character-pose pose-${currentMode.id}`}>
              <div
                key={currentMode.id}
                className="character-speech-bubble"
                aria-live="polite"
              >
                <span className="speech-dot" aria-hidden="true" />
                <span>{currentMode.bubble}</span>
              </div>

              {currentMode.id === 'sleeping' && (
                <div className="pose-prop prop-zzz" aria-hidden="true">
                  <span className="z-1">Z</span>
                  <span className="z-2">z</span>
                  <span className="z-3">z</span>
                </div>
              )}

              <div className="character-3d-frame">
                <BhaveshRigAvatar mode={currentMode.id} />
              </div>

              <div className="character-floor-shadow" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="hero-flank-meta" style={{ marginTop: 10 }}>
          <div className="hero-flank-left">
            <h1 className="hero-clean-h1">{SITE_INFO.heroHeading}</h1>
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
              {SITE_INFO.availability}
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
