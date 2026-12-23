import {
  ABOUT_SECTION,
  PROCESS_STEPS,
  SERVICES,
} from '../data/portfolioData';

export default function ServicesProcessBento() {
  return (
    <>
      {/* ================================================================
          IMAGE 2 PANEL 3: HIGH-CONTRAST BENTO SERVICES + 3D STACKED DISCS
          ================================================================ */}
      <section id="services" className="section-wrap perf-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow-label">THE CRAFT</p>
              <h2 className="section-heading">Services.</h2>
            </div>
            <p className="section-desc">
              From the first hook to the final frame. Good content,
              thoughtfully edited.
            </p>
          </div>

          <div className="bento-contrast-layout">
            <div className="services-bento-grid">
              {SERVICES.map((service, idx) => {
                const isContrast = idx === 1 || idx === 2;
                return (
                  <article
                    key={service.id}
                    className={`bento-card ${
                      isContrast ? 'contrast' : 'dark'
                    }`}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.78rem',
                          opacity: 0.65,
                        }}
                      >
                        {service.number}
                      </span>
                      <h3
                        style={{
                          margin: '10px 0 8px',
                          fontSize: '1.35rem',
                          fontWeight: 800,
                          letterSpacing: '-0.03em',
                        }}
                      >
                        {service.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.92rem',
                          lineHeight: 1.55,
                          opacity: 0.82,
                        }}
                      >
                        {service.description}
                      </p>
                    </div>

                    <div className="tag-row">
                      {service.deliverables.map((item) => (
                        <span key={item} className="mini-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="discs-3d-panel">
              <div className="disc-stack" aria-hidden="true">
                <div className="chrome-disc" />
                <div className="chrome-disc" />
                <div className="chrome-disc" />
                <div className="chrome-disc" />
              </div>
              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.16em',
                    color: 'var(--text-muted)',
                  }}
                >
                  CRAFTED FRAME BY FRAME
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: '1.08rem',
                    fontWeight: 700,
                  }}
                >
                  Zero clutter. Maximum retention.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          PROCESS SECTION
          ================================================================ */}
      <section id="process" className="section-wrap perf-section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow-label">HOW WE GET THERE</p>
              <h2 className="section-heading">
                Simple process. Considered results.
              </h2>
            </div>
            <p className="section-desc">
              Clear communication. Intentional edits. A smooth path from idea
              to upload.
            </p>
          </div>

          <div className="process-row">
            {PROCESS_STEPS.map((item, idx) => (
              <article
                key={item.step}
                className={`bento-card ${idx === 1 ? 'contrast' : 'dark'}`}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    opacity: 0.65,
                  }}
                >
                  {item.step}
                </span>
                <div>
                  <h3
                    style={{
                      margin: '0 0 8px',
                      fontSize: '1.22rem',
                      fontWeight: 800,
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.9rem',
                      lineHeight: 1.55,
                      opacity: 0.8,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          ABOUT SECTION
          ================================================================ */}
      <section id="about" className="section-wrap perf-section">
        <div className="container">
          <div className="about-split">
            <div>
              <p className="eyebrow-label">{ABOUT_SECTION.eyebrow}</p>
              <h2 className="section-heading">{ABOUT_SECTION.heading}</h2>
              <p
                style={{
                  margin: '16px 0 0',
                  fontSize: '1.04rem',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                {ABOUT_SECTION.body}
              </p>
            </div>

            <div className="stat-tiles">
              <div className="stat-tile contrast">
                <div
                  style={{
                    fontSize: '2.1rem',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.05,
                  }}
                >
                  42+
                </div>
                <div style={{ fontSize: '0.82rem', marginTop: 4, opacity: 0.8 }}>
                  Published Edits
                </div>
              </div>
              <div className="stat-tile">
                <div
                  style={{
                    fontSize: '2.1rem',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.05,
                  }}
                >
                  4
                </div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    marginTop: 4,
                    color: 'var(--text-muted)',
                  }}
                >
                  Core Specialties
                </div>
              </div>
              <div className="stat-tile">
                <div
                  style={{
                    fontSize: '2.1rem',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.05,
                  }}
                >
                  6
                </div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    marginTop: 4,
                    color: 'var(--text-muted)',
                  }}
                >
                  Studio Tools
                </div>
              </div>
              <div className="stat-tile contrast">
                <div
                  style={{
                    fontSize: '2.1rem',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    lineHeight: 1.05,
                  }}
                >
                  24H
                </div>
                <div style={{ fontSize: '0.82rem', marginTop: 4, opacity: 0.8 }}>
                  Clear Check-ins
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
