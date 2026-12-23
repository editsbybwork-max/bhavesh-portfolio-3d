import { useMemo, useState } from 'react';
import { Film, Play, Search } from 'lucide-react';
import {
  ALL_LENGTHS,
  ALL_NICHES,
  PROJECTS,
  getFormatMatch,
} from '../data/portfolioData';
import LiquidGlassCard from './LiquidGlassCard';

const FORMAT_TABS = [
  { id: 'All', label: 'All', count: PROJECTS.length },
  {
    id: 'Reels',
    label: 'Reels',
    count: PROJECTS.filter((p) => getFormatMatch(p, 'Reels')).length,
  },
  {
    id: 'YouTube',
    label: 'YouTube',
    count: PROJECTS.filter((p) => getFormatMatch(p, 'YouTube')).length,
  },
  {
    id: 'Ads',
    label: 'Ads',
    count: PROJECTS.filter((p) => getFormatMatch(p, 'Ads')).length,
  },
];

export default function WorkShowcase({ onSelectVideo }) {
  const [formatTab, setFormatTab] = useState('All');
  const [niche, setNiche] = useState('All niches');
  const [lengthFilter, setLengthFilter] = useState('All lengths');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState({});

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((item) => {
      if (!getFormatMatch(item, formatTab)) return false;
      if (niche !== 'All niches' && item.niche !== niche) return false;
      if (lengthFilter !== 'All lengths' && item.length !== lengthFilter)
        return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.niche.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [formatTab, niche, lengthFilter, query]);

  const visibleProjects = expanded
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  return (
    <section id="work" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">SELECTED WORK</p>
            <h2 className="section-title">Made to hold your attention.</h2>
          </div>
          <p className="section-subcopy">
            Different formats. Same obsession. Every frame has a reason.
          </p>
        </div>

        <div
          className="liquid-glass work-controls-bar"
          role="region"
          aria-label="Filter work"
        >
          <div className="format-tabs" role="tablist" aria-label="Format tabs">
            {FORMAT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={formatTab === tab.id}
                id={`tab-format-${tab.id.toLowerCase()}`}
                className={`format-tab-btn ${
                  formatTab === tab.id ? 'active' : ''
                }`}
                onClick={() => {
                  setFormatTab(tab.id);
                  setExpanded(false);
                }}
              >
                <span>{tab.label}</span>
                <span className="tab-count">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="work-filters-right">
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search
                size={14}
                style={{
                  position: 'absolute',
                  left: 12,
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="search"
                id="work-search-input"
                className="glass-search"
                style={{ paddingLeft: 34, width: 175 }}
                placeholder="Search edits..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search edits"
              />
            </div>

            <select
              id="filter-niche-select"
              className="glass-select"
              aria-label="Filter by niche"
              value={niche}
              onChange={(e) => {
                setNiche(e.target.value);
                setExpanded(false);
              }}
            >
              {ALL_NICHES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              id="filter-length-select"
              className="glass-select"
              aria-label="Filter by length"
              value={lengthFilter}
              onChange={(e) => {
                setLengthFilter(e.target.value);
                setExpanded(false);
              }}
            >
              {ALL_LENGTHS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div
            className="liquid-glass"
            style={{
              borderRadius: 28,
              padding: '48px 24px',
              textAlign: 'center',
            }}
          >
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              No edits match these filters. Try resetting to All formats.
            </p>
            <button
              type="button"
              className="apple-btn-primary"
              style={{ marginTop: 18, height: 42 }}
              onClick={() => {
                setFormatTab('All');
                setNiche('All niches');
                setLengthFilter('All lengths');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="work-grid">
            {visibleProjects.map((project, idx) => {
              const thumbFailed = Boolean(failedThumbs[project.id]);
              return (
                <LiquidGlassCard
                  key={project.id}
                  as="article"
                  className="work-card"
                  tiltStrength={6}
                  onClick={() => onSelectVideo(project, filteredProjects)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectVideo(project, filteredProjects);
                    }
                  }}
                >
                  <div className="work-card-media">
                    {!thumbFailed ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="work-card-thumb"
                        loading="lazy"
                        onError={() =>
                          setFailedThumbs((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background:
                            'radial-gradient(circle at 30% 25%, rgba(56,168,255,0.22), #0c0e14)',
                          color: 'rgba(255,255,255,0.45)',
                        }}
                      >
                        <Film size={36} />
                      </div>
                    )}
                    <div className="work-card-overlay">
                      <span className="work-card-index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="play-glass-orb" aria-hidden="true">
                        <Play size={20} fill="currentColor" />
                      </span>
                    </div>
                  </div>

                  <div className="work-card-body">
                    <h3 className="work-card-title">{project.title}</h3>
                    <div className="work-card-tags">
                      <span className="tag-pill">{project.niche}</span>
                      <span className="tag-pill">{project.length}</span>
                    </div>
                  </div>
                </LiquidGlassCard>
              );
            })}
          </div>
        )}

        {filteredProjects.length > 6 && (
          <div className="work-more-wrap">
            <button
              type="button"
              id="toggle-more-videos-btn"
              className="liquid-glass apple-btn-glass"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded
                ? 'Show Less'
                : `More Videos (${filteredProjects.length - 6} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
