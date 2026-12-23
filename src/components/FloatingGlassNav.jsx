import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Reviews', href: '#reviews' },
  { label: 'Kit', href: '#kit' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function FloatingGlassNav({ theme, onToggleTheme }) {
  const [activeHash, setActiveHash] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 240) {
        setActiveHash('');
        return;
      }
      const sections = ['contact', 'about', 'process', 'services', 'work', 'kit'];
      let matched = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 240) {
          matched = `#${id}`;
          break;
        }
      }
      setActiveHash(matched);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="top-nav-wrap">
        <nav className="top-nav-bar" aria-label="Main navigation">
          <a href="#top" className="brand-wordmark">
            <span className="live-dot" aria-hidden="true" />
            <span>BHAVESH</span>
          </a>

          <div className="nav-center-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link-pill ${
                  activeHash === item.href ? 'active' : ''
                }`}
                onClick={() => setActiveHash(item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-right-group">
            <button
              type="button"
              id="theme-toggle-btn"
              className="apple-switch"
              onClick={onToggleTheme}
              role="switch"
              aria-checked={theme === 'frost'}
              aria-label="Toggle dark and light studio mode"
              title={
                theme === 'obsidian'
                  ? 'Switch to Studio Light'
                  : 'Switch to Cinema Dark'
              }
            >
              <span className="apple-switch-knob" />
            </button>

            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid nav-cta-desktop"
              style={{ height: 34, padding: '0 14px', fontSize: '0.82rem' }}
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              id="mobile-menu-toggle"
              className="mobile-menu-trigger"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="mobile-nav-sheet">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link-pill ${
                activeHash === item.href ? 'active' : ''
              }`}
              onClick={() => {
                setActiveHash(item.href);
                setMobileOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE_INFO.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid"
            style={{ marginTop: 4 }}
            onClick={() => setMobileOpen(false)}
          >
            <MessageCircle size={15} />
            <span>Let&apos;s Talk</span>
          </a>
        </div>
      )}
    </>
  );
}
