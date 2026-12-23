import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Coffee,
  Instagram,
  Laptop,
  MessageCircle,
  Scissors,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';

const CHARACTER_MODES = [
  {
    id: 'hello',
    label: 'Hello',
    bubble: 'Hello! 👋 Ready to edit?',
    hudTag: 'POSE 01 · SAYING HELLO',
    icon: Sparkles,
  },
  {
    id: 'welcome',
    label: 'Welcome',
    bubble: 'Welcome to my portfolio! 🎬',
    hudTag: 'POSE 02 · WELCOME',
    icon: Sparkles,
  },
  {
    id: 'working',
    label: 'Working',
    bubble: 'On client work right now 💻',
    hudTag: 'POSE 03 · WORKING',
    icon: Laptop,
  },
  {
    id: 'editing',
    label: 'Editing',
    bubble: 'Cutting reels frame by frame ✂️',
    hudTag: 'POSE 04 · EDITING',
    icon: Scissors,
  },
  {
    id: 'sleeping',
    label: 'Sleeping',
    bubble: 'Rendering 4K overnight... 😴',
    hudTag: 'POSE 05 · AFK SLEEPING',
    icon: Coffee,
  },
];

export default function HeroEditorialStage() {
  const stageRef = useRef(null);
  const [modeIndex, setModeIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return undefined;
    const timer = window.setInterval(() => {
      setModeIndex((prev) => (prev + 1) % CHARACTER_MODES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const currentMode = CHARACTER_MODES[modeIndex];

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty('--px-back', `${(-nx * 24).toFixed(1)}px`);
    el.style.setProperty('--py-back', `${(-ny * 12).toFixed(1)}px`);
    el.style.setProperty('--px-front', `${(nx * 20).toFixed(1)}px`);
    el.style.setProperty('--py-front', `${(ny * 10).toFixed(1)}px`);
    el.style.setProperty('--tilt-y', `${(nx * 14).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${(-ny * 8).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--px-back', '0px');
    el.style.setProperty('--py-back', '0px');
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
      {/* Lightweight Animated 3D Studio Background Layer */}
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
          <span>{currentMode.hudTag}</span>
        </div>

        <div ref={stageRef} className="hero-stage-center">
          <div className="hero-word-layer" aria-hidden="true">
            <h1 className="hero-giant-name">BHAVESH</h1>
          </div>

          <div className="hero-character-layer">
            <div className={`hero-character-pose pose-${currentMode.id}`}>
              {/* Dynamic Animated Speech Bubble */}
              <div
                key={currentMode.id}
                className="character-speech-bubble"
                aria-live="polite"
              >
                <span className="speech-dot" aria-hidden="true" />
                <span>{currentMode.bubble}</span>
              </div>

              {/* Contextual Floating 3D Editor Props per Pose */}
              {currentMode.id === 'hello' && (
                <div className="pose-prop prop-wave" aria-hidden="true">
                  👋
                </div>
              )}

              {currentMode.id === 'welcome' && (
                <div className="pose-prop prop-badge" aria-hidden="true">
                  <span>4K STUDIO</span>
                </div>
              )}

              {currentMode.id === 'working' && (
                <div className="pose-prop prop-laptop" aria-hidden="true">
                  <div className="mini-laptop-screen">
                    <span className="mini-bar w1" />
                    <span className="mini-bar w2" />
                    <span className="mini-bar w3" />
                  </div>
                  <div className="mini-laptop-base" />
                </div>
              )}

              {currentMode.id === 'editing' && (
                <div className="pose-prop prop-editing" aria-hidden="true">
                  <Scissors size={16} />
                  <span>CUT · 00:14</span>
                </div>
              )}

              {currentMode.id === 'sleeping' && (
                <div className="pose-prop prop-zzz" aria-hidden="true">
                  <span className="z-1">Z</span>
                  <span className="z-2">z</span>
                  <span className="z-3">z</span>
                </div>
              )}

              <div className="character-3d-frame">
                <img
                  src="/bhavesh-bw-cutout.png"
                  alt={SITE_INFO.portraitAlt}
                  className="hero-character-img"
                />
              </div>

              <div className="character-floor-shadow" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Interactive Pose Switcher Pills */}
        <div className="pose-switcher-bar" role="group" aria-label="Character animations">
          {CHARACTER_MODES.map((mode, idx) => {
            const Icon = mode.icon;
            const active = idx === modeIndex;
            return (
              <button
                key={mode.id}
                type="button"
                className={`pose-pill-btn ${active ? 'active' : ''}`}
                onClick={() => {
                  setModeIndex(idx);
                  setAutoCycle(false);
                }}
              >
                <Icon size={13} />
                <span>{mode.label}</span>
              </button>
            );
          })}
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
