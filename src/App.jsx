import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Instagram,
  MessageCircle,
  Youtube,
} from 'lucide-react';
import { FAQS, SITE_INFO } from './data/portfolioData';
import FloatingGlassNav from './components/FloatingGlassNav';
import HeroEditorialStage from './components/HeroEditorialStage';
import ClientReviewsSection from './components/ClientReviewsSection';
import ViewsImpactCounter from './components/ViewsImpactCounter';
import EditorWorkspaceKit from './components/EditorWorkspaceKit';
import LaptopWorkShowcase from './components/LaptopWorkShowcase';
import WorkShowcase from './components/WorkShowcase';
import ServicesProcessBento from './components/ServicesProcessBento';
import VideoTheaterModal from './components/VideoTheaterModal';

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
    <div>
      <FloatingGlassNav theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <HeroEditorialStage />
        <ClientReviewsSection />
        <ViewsImpactCounter />
        <EditorWorkspaceKit />
        <LaptopWorkShowcase onSelectVideo={handleSelectVideo} />
        <WorkShowcase onSelectVideo={handleSelectVideo} />
        <ServicesProcessBento />

        {/* ================================================================
            FAQ SECTION
            ================================================================ */}
        <section className="section-wrap perf-section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow-label">GOOD TO KNOW</p>
                <h2 className="section-heading">
                  A few answers. Before we start.
                </h2>
              </div>
            </div>

            <div className="faq-stack">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="faq-card">
                    <button
                      type="button"
                      id={`faq-trigger-${idx}`}
                      className="faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div className="faq-body">
                        {faq.answer}
                        {faq.ctaHref && (
                          <a
                            href={faq.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              marginLeft: 8,
                              fontWeight: 700,
                              textDecoration: 'underline',
                              textUnderlineOffset: 4,
                            }}
                          >
                            {faq.ctaLabel}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            CONTACT SECTION
            ================================================================ */}
        <section id="contact" className="section-wrap perf-section">
          <div className="container">
            <div className="contact-box">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.18em',
                  opacity: 0.72,
                }}
              >
                YOUR NEXT GREAT EDIT STARTS HERE
              </span>
              <h2
                style={{
                  margin: 0,
                  maxWidth: 680,
                  fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.05,
                }}
              >
                Let&apos;s make your next video unforgettable.
              </h2>
              <p style={{ margin: 0, maxWidth: 500, opacity: 0.78 }}>
                {SITE_INFO.availability}. Share your raw footage or brief and
                let&apos;s cut something worth watching to the end.
              </p>

              <div
                style={{
                  marginTop: 10,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <a
                  href={SITE_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                >
                  <MessageCircle size={16} />
                  <span>Let&apos;s Talk on WhatsApp</span>
                </a>

                <a
                  href={SITE_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <Instagram size={16} />
                  <span>DM on Instagram</span>
                  <ArrowUpRight size={14} />
                </a>

                <a
                  href={SITE_INFO.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <Youtube size={16} />
                  <span>YouTube Channel</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="container">
        <div className="site-footer">
          <span>© 2026 {SITE_INFO.name}</span>
          <a
            href="#top"
            className="btn-outline"
            style={{ height: 34, padding: '0 14px', fontSize: '0.8rem' }}
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </footer>

      <VideoTheaterModal
        video={activeVideo}
        playlist={activePlaylist}
        onClose={() => setActiveVideo(null)}
        onSelectVideo={handleSelectVideo}
      />
    </div>
  );
}
