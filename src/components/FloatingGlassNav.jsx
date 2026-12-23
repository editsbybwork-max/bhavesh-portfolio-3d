import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function FloatingGlassNav({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 260) {
        setActiveHash('');
        return;
      }
      const sections = ['contact', 'about', 'process', 'work', 'services'];
      let matched = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            matched = `#${id}`;
            break;
          }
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
      <header className="nav-wrapper">
        <nav
          aria-label="Main navigation"
          className={`liquid-glass liquid-glass-strong nav-dock ${
            scrolled ? 'scrolled' : ''
          }`}
        >
          <a href="#top" className="nav-brand">
            <span className="nav-status-dot" aria-hidden="true" />
            <span>{SITE_INFO.brand}</span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link-item ${
                  activeHash === item.href ? 'active' : ''
                }`}
                onClick={() => setActiveHash(item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              id="theme-toggle-btn"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={
                theme === 'obsidian'
                  ? 'Switch to Spatial Frost light theme'
                  : 'Switch to Studio Obsidian dark theme'
              }
              title={
                theme === 'obsidian' ? 'Spatial Frost' : 'Studio Obsidian'
              }
            >
              {theme === 'obsidian' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn-primary nav-cta nav-cta-desktop"
            >
              <MessageCircle size={15} />
              <span>Let&apos;s Talk</span>
            </a>

            <button
              type="button"
              id="mobile-menu-toggle"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="liquid-glass liquid-glass-strong mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link-item ${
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
            className="apple-btn-primary"
            style={{ marginTop: 6 }}
            onClick={() => setMobileOpen(false)}
          >
            <MessageCircle size={16} />
            <span>Let&apos;s Talk</span>
          </a>
        </div>
      )}
    </>
  );
}
