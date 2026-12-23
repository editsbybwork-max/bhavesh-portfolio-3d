import { useMemo, useState } from 'react';
import { Film, Play } from 'lucide-react';
import {
  ALL_LENGTHS,
  ALL_NICHES,
  PROJECTS,
  getFormatMatch,
} from '../data/portfolioData';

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
    <section
      id="work"
      className="section-wrap perf-section"
      style={{ paddingTop: 24 }}
    >
      <div className="container">
        <div className="section-head" style={{ marginBottom: 22 }}>
          <div>
            <p className="eyebrow-label">SELECTED WORK · FULL ARCHIVE</p>
            <h2 className="section-heading">All Edits ({PROJECTS.length}).</h2>
          </div>
          <p className="section-desc">
            Different formats. Same obsession. Every frame has a reason.
          </p>
        </div>

        <div className="filter-bar" role="region" aria-label="Filter work">
          <div className="tab-group" role="tablist" aria-label="Format tabs">
            {FORMAT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={formatTab === tab.id}
                id={`tab-format-${tab.id.toLowerCase()}`}
                className={`filter-tab ${
                  formatTab === tab.id ? 'active' : ''
                }`}
                onClick={() => {
                  setFormatTab(tab.id);
                  setExpanded(false);
                }}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          <div className="filter-inputs">
            <input
              type="search"
              id="work-search-input"
              className="clean-input"
              placeholder="Search edits..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search edits"
            />

            <select
              id="filter-niche-select"
              className="clean-select"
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
              className="clean-select"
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
            style={{
              borderRadius: 24,
              padding: 40,
              textAlign: 'center',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)' }}>
              No edits match these filters.
            </p>
            <button
              type="button"
              className="btn-solid"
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
          <div className="work-grid-3">
            {visibleProjects.map((project, idx) => {
              const thumbFailed = Boolean(failedThumbs[project.id]);
              return (
                <article
                  key={project.id}
                  className="video-tile"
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
                  <div className="video-tile-thumb">
                    {!thumbFailed ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="reel-thumb-img"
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
                          display: 'grid',
                          placeItems: 'center',
                          color: 'rgba(255,255,255,0.45)',
                        }}
                      >
                        <Film size={32} />
                      </div>
                    )}
                    <div className="reel-play-badge">
                      <span
                        style={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: 'rgba(0,0,0,0.65)',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="play-pill-circle" aria-hidden="true">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </div>
                  </div>

                  <div className="video-tile-body">
                    <h3 className="video-tile-title">{project.title}</h3>
                    <div className="tag-row">
                      <span className="mini-tag">{project.niche}</span>
                      <span className="mini-tag">{project.length}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {filteredProjects.length > 6 && (
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              id="toggle-more-videos-btn"
              className="btn-outline"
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
