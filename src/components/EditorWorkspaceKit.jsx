import { useState } from 'react';
import { Check, Film, FolderOpen, Scissors, Sliders } from 'lucide-react';
import { SITE_INFO, TOOLKIT } from '../data/portfolioData';

const ACTION_MODES = ['Cut', 'Grade', 'Motion', 'Export'];

export default function EditorWorkspaceKit() {
  const [activeTool, setActiveTool] = useState(TOOLKIT[0]);
  const [activeMode, setActiveMode] = useState('Cut');

  return (
    <section id="kit" className="section-wrap perf-section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow-label">THE TOOLKIT &amp; WORKSPACE</p>
            <h2 className="section-heading">
              Fluent in the tools you already use.
            </h2>
          </div>
          <p className="section-desc">
            Every cut, color node, keyframe, and sound stem engineered inside a
            clean studio workflow.
          </p>
        </div>

        <div className="workspace-board">
          <div className="workspace-top-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ACTION_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={
                    activeMode === mode ? 'btn-solid' : 'btn-outline'
                  }
                  style={{ height: 34, padding: '0 14px', fontSize: '0.8rem' }}
                  onClick={() => setActiveMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div
              className="dashed-box"
              style={{
                padding: '6px 12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
              }}
            >
              <Sliders size={13} />
              <span>
                ACTIVE: {activeTool.name.toUpperCase()} · {activeMode.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="workspace-main-grid">
            {/* Transform Selection Box around 3D Frosted Metallic Edit Kit Folder */}
            <div className="folder-transform-frame">
              <span className="transform-handle tl" aria-hidden="true" />
              <span className="transform-handle tr" aria-hidden="true" />
              <span className="transform-handle bl" aria-hidden="true" />
              <span className="transform-handle br" aria-hidden="true" />

              <div className="edit-kit-folder">
                <span className="folder-tab" aria-hidden="true" />

                <div className="folder-title-box">
                  <span className="transform-handle tl" aria-hidden="true" />
                  <span className="transform-handle tr" aria-hidden="true" />
                  <span className="transform-handle bl" aria-hidden="true" />
                  <span className="transform-handle br" aria-hidden="true" />
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: '1.65rem',
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    <FolderOpen size={24} />
                    <span>Edit Kit</span>
                  </div>
                </div>

                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '0.9rem',
                    color: 'rgba(245,245,247,0.75)',
                    lineHeight: 1.5,
                  }}
                >
                  {activeTool.name} — {activeTool.role}. Built for scroll-stopping
                  hooks, clean rhythm, and consistent delivery.
                </p>

                <div className="nle-timeline-track">
                  <div className="nle-lane">
                    <span className="nle-lane-label">V2 GFX</span>
                    <div className="nle-clips">
                      <span className="nle-clip solid" style={{ flex: 1 }}>
                        HOOK TITLES
                      </span>
                      <span className="nle-clip muted" style={{ flex: 1.2 }}>
                        KEYFRAMES
                      </span>
                    </div>
                  </div>
                  <div className="nle-lane">
                    <span className="nle-lane-label">V1 CUT</span>
                    <div className="nle-clips">
                      <span className="nle-clip muted" style={{ flex: 1.2 }}>
                        A-ROLL
                      </span>
                      <span className="nle-clip solid" style={{ flex: 1 }}>
                        {activeTool.code} · {activeMode.toUpperCase()}
                      </span>
                      <span className="nle-clip muted" style={{ flex: 0.8 }}>
                        GRADE
                      </span>
                    </div>
                  </div>
                  <div className="nle-lane">
                    <span className="nle-lane-label">A1 SFX</span>
                    <div className="nle-clips">
                      <span className="nle-clip muted" style={{ flex: 1 }}>
                        RISER + HIT
                      </span>
                      <span className="nle-clip muted" style={{ flex: 1 }}>
                        VOCAL CLEANUP
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Dashed Editor Tool Selector + Availability CTA */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="toolkit-pills-grid">
                {TOOLKIT.map((tool) => {
                  const isActive = activeTool.name === tool.name;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      className={`tool-chip ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveTool(tool)}
                    >
                      <span className="tool-code-badge">{tool.code}</span>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {tool.name}
                        </div>
                        <div
                          style={{
                            fontSize: '0.74rem',
                            opacity: 0.72,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {tool.role}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                className="dashed-box"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '14px 16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Scissors size={16} />
                  <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                    {SITE_INFO.availability}
                  </span>
                </div>
                <a
                  href={SITE_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                  style={{ height: 36, padding: '0 16px', fontSize: '0.82rem' }}
                >
                  <Check size={14} />
                  <span>Select &amp; Book Edit</span>
                </a>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  alignItems: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <Film size={14} />
                <span>42+ PROJECTS DELIVERED · REELS · YOUTUBE · COMMERCIALS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
