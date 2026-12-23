import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Film,
  Instagram,
  Layers,
  MessageCircle,
  Palette,
  Scissors,
  Sparkles,
  Youtube,
} from 'lucide-react';
import {
  ABOUT_SECTION,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  SITE_INFO,
  TOOLKIT,
} from './data/portfolioData';
import LiquidGlassScene3D from './components/LiquidGlassScene3D';
import FloatingGlassNav from './components/FloatingGlassNav';
import LiquidGlassCard from './components/LiquidGlassCard';
import FeaturedSpatialCarousel from './components/FeaturedSpatialCarousel';
import WorkShowcase from './components/WorkShowcase';
import VideoTheaterModal from './components/VideoTheaterModal';

const SERVICE_ICONS = {
  reels: Scissors,
  youtube: Film,
  color: Palette,
  motion: Sparkles,
};

export default function App() {
  const [theme, setTheme] = useState('obsidian');
  const [openFaq, setOpenFaq] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const [activePlaylist, setActivePlaylist] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'obsidian' ? 'frost' : 'obsidian'));
  };

  const handleSelectVideo = (video, playlist) => {
    setActiveVideo(video);
    setActivePlaylist(playlist);
  };

  return (
    <div id="top" className="app-root">
      <div className="studio-ambient" aria-hidden="true" />
      <LiquidGlassScene3D theme={theme} />

      <div className="app-shell">
        <FloatingGlassNav theme={theme} onToggleTheme={handleToggleTheme} />

        {/* ================================================================
            HERO SECTION
            ================================================================ */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div>
                <p className="hero-eyebrow">{SITE_INFO.eyebrow}</p>
                <h1 className="hero-title">{SITE_INFO.heroHeading}</h1>
                <p className="hero-subtitle">{SITE_INFO.heroSubheading}</p>

                <div className="hero-cta-row">
                  <a href="#work" className="apple-btn-primary">
                    <span>View My Work</span>
                    <ArrowDown size={16} />
                  </a>

                  <a
                    href={SITE_INFO.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass apple-btn-glass"
                  >
                    <Instagram size={16} />
                    <span>Follow {SITE_INFO.links.instagramHandle}</span>
                  </a>

                  <a
                    href={SITE_INFO.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass apple-btn-glass"
                  >
                    <MessageCircle size={16} />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="hero-meta-strip">
                  <span className="glass-capsule hero-availability">
                    <span className="nav-status-dot" aria-hidden="true" />
                    <span>{SITE_INFO.availability}</span>
                  </span>
                  <span>Reels · YouTube · Commercials · Color</span>
                </div>
              </div>

              <div className="portrait-stage">
                <LiquidGlassCard className="portrait-card" strong tiltStrength={10}>
                  <div className="portrait-inner">
                    <img
                      src={SITE_INFO.portraitUrl}
                      alt={SITE_INFO.portraitAlt}
                      className="portrait-img"
                    />
                    <div className="portrait-gradient" />
                    <div className="portrait-overlay">
                      <div>
                        <div className="portrait-overlay-brand">
                          {SITE_INFO.portraitOverlayTitle}
                        </div>
                        <div className="portrait-overlay-caption">
                          {SITE_INFO.portraitOverlayCaption}
                        </div>
                      </div>
                      <Layers size={18} style={{ opacity: 0.8 }} />
                    </div>
                  </div>
                </LiquidGlassCard>
              </div>
            </div>

            <div className="hero-bottom-bar">
              <div className="hero-scroll-row">
                <a href="#services" className="scroll-explore-link">
                  <span>{SITE_INFO.scrollPrompt}</span>
                  <ArrowDown size={14} />
                </a>
                <span>{SITE_INFO.craftedLabel}</span>
              </div>

              <div className="liquid-glass marquee-shell" aria-hidden="true">
                <div className="marquee-track">
                  {[0, 1, 2, 3].map((idx) => (
                    <span key={idx} className="marquee-item">
                      {SITE_INFO.marqueeText}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SPATIAL 3D FEATURED VIDEOS
            ================================================================ */}
        <FeaturedSpatialCarousel onSelectVideo={handleSelectVideo} />

        {/* ================================================================
            SERVICES SECTION
            ================================================================ */}
        <section id="services" className="section-block">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">THE CRAFT</p>
                <h2 className="section-title">Services.</h2>
              </div>
              <p className="section-subcopy">
                From the first hook to the final frame. Good content,
                thoughtfully edited.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.id] || Film;
                return (
                  <LiquidGlassCard
                    key={service.id}
                    as="article"
                    className="service-card"
                    tiltStrength={7}
                  >
                    <div>
                      <div className="service-card-top">
                        <span className="tool-3d-cap" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <span className="service-index">{service.number}</span>
                      </div>
                      <h3 className="service-title" style={{ marginTop: 22 }}>
                        {service.title}
                      </h3>
                      <p className="service-desc">{service.description}</p>
                    </div>

                    <div className="deliverables-row">
                      {service.deliverables.map((item) => (
                        <span key={item} className="tag-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </LiquidGlassCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            TOOLKIT 3D GLASS CAPSULES
            ================================================================ */}
        <section className="section-block" style={{ paddingTop: 32 }}>
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">THE TOOLKIT</p>
                <h2 className="section-title">
                  Fluent in the tools you already use.
                </h2>
              </div>
            </div>

            <div className="toolkit-grid">
              {TOOLKIT.map((tool) => (
                <LiquidGlassCard
                  key={tool.name}
                  className="tool-capsule-card"
                  tiltStrength={9}
                >
                  <div className="tool-3d-cap" aria-hidden="true">
                    {tool.code}
                  </div>
                  <div>
                    <h3 className="tool-name">{tool.name}</h3>
                    <p className="tool-role">{tool.role}</p>
                  </div>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SELECTED WORK (ALL 42 PROJECTS)
            ================================================================ */}
        <WorkShowcase onSelectVideo={handleSelectVideo} />

        {/* ================================================================
            PROCESS SECTION
            ================================================================ */}
        <section id="process" className="section-block">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">HOW WE GET THERE</p>
                <h2 className="section-title">
                  Simple process. Considered results.
                </h2>
              </div>
              <p className="section-subcopy">
                Clear communication. Intentional edits. A smooth path from idea
                to upload.
              </p>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((item) => (
                <LiquidGlassCard
                  key={item.step}
                  as="article"
                  className="process-card"
                  tiltStrength={8}
                >
                  <span className="process-step-num">{item.step}</span>
                  <h3 className="process-title">{item.title}</h3>
                  <p className="process-desc">{item.description}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            ABOUT SECTION
            ================================================================ */}
        <section id="about" className="section-block">
          <div className="container">
            <LiquidGlassCard className="about-card" strong tiltStrength={4}>
              <div>
                <p className="section-eyebrow">{ABOUT_SECTION.eyebrow}</p>
                <h2 className="section-title">{ABOUT_SECTION.heading}</h2>
                <p className="about-body">{ABOUT_SECTION.body}</p>
              </div>

              <div className="about-stats-grid">
                <div className="about-mini-cap">
                  <span className="about-mini-val">42+</span>
                  <span className="about-mini-lbl">Published Edits</span>
                </div>
                <div className="about-mini-cap">
                  <span className="about-mini-val">4</span>
                  <span className="about-mini-lbl">Core Specialties</span>
                </div>
                <div className="about-mini-cap">
                  <span className="about-mini-val">6</span>
                  <span className="about-mini-lbl">Studio Tools</span>
                </div>
                <div className="about-mini-cap">
                  <span className="about-mini-val">4-Step</span>
                  <span className="about-mini-lbl">Clear Workflow</span>
                </div>
              </div>
            </LiquidGlassCard>
          </div>
        </section>

        {/* ================================================================
            FAQ SECTION
            ================================================================ */}
        <section className="section-block">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">GOOD TO KNOW</p>
                <h2 className="section-title">
                  A few answers. Before we start.
                </h2>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`liquid-glass faq-item ${isOpen ? 'open' : ''}`}
                  >
                    <button
                      type="button"
                      id={`faq-trigger-${idx}`}
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                    </button>
                    <div className="faq-answer-wrap">
                      <div className="faq-answer-inner">
                        <p className="faq-answer-text">
                          {faq.answer}
                          {faq.ctaHref && (
                            <a
                              href={faq.ctaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="faq-inline-link"
                            >
                              {faq.ctaLabel}
                            </a>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            CONTACT SECTION
            ================================================================ */}
        <section id="contact" className="section-block">
          <div className="container">
            <LiquidGlassCard className="contact-card" strong tiltStrength={4}>
              <p className="section-eyebrow">
                YOUR NEXT GREAT EDIT STARTS HERE
              </p>
              <h2 className="contact-title">
                Let&apos;s make your next video unforgettable.
              </h2>
              <p className="section-subcopy" style={{ maxWidth: 520 }}>
                {SITE_INFO.availability}. Share your raw footage or project
                brief and let&apos;s craft something worth watching to the end.
              </p>

              <div className="contact-actions">
                <a
                  href={SITE_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-btn-primary"
                >
                  <MessageCircle size={17} />
                  <span>Let&apos;s Talk on WhatsApp</span>
                </a>

                <a
                  href={SITE_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass apple-btn-glass"
                >
                  <Instagram size={17} />
                  <span>DM on Instagram</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={SITE_INFO.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass apple-btn-glass"
                >
                  <Youtube size={17} />
                  <span>YouTube Channel</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </LiquidGlassCard>
          </div>
        </section>

        {/* ================================================================
            FOOTER
            ================================================================ */}
        <footer className="container">
          <div className="footer-bar">
            <span>© 2026 {SITE_INFO.name}</span>
            <a
              href="#top"
              className="glass-capsule"
              style={{ padding: '8px 16px', fontSize: '0.82rem' }}
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </a>
          </div>
        </footer>
      </div>

      <VideoTheaterModal
        video={activeVideo}
        playlist={activePlaylist}
        onClose={() => setActiveVideo(null)}
        onSelectVideo={handleSelectVideo}
      />
    </div>
  );
}
