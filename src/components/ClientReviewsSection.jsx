import { useEffect, useState } from 'react';
import { Sparkles, Star } from 'lucide-react';

const REACTION_CHIPS = [
  'Work Good ✓',
  'Nice Work 🔥',
  'Clean Cuts ✂️',
  'Crazy Pacing ⚡',
  '10/10 Color Grade 🎨',
  'Hook Master 🎯',
  'Fast Delivery 🚀',
  'Pure Cinema 🎬',
];

const REVIEWS_ROW_1 = [
  {
    quote: 'Work good! Retention jumped past 80% on the very first reel.',
    author: 'Aarav Mehta',
    role: 'Tech Creator',
    badge: 'Work Good',
    anim: 'anim-bob',
  },
  {
    quote: 'Nice work bhai! Best hook pacing and sound design we have ever used.',
    author: 'Rohan Kapoor',
    role: 'Finance Reels',
    badge: 'Nice Work',
    anim: 'anim-tilt',
  },
  {
    quote: 'Cleanest cuts & seamless B-roll flow. Views crossed 2.4M in 5 days.',
    author: 'Sana Verma',
    role: 'Skincare Brand',
    badge: '2.4M Views',
    anim: 'anim-pulse',
  },
  {
    quote: 'Good work! Delivered ahead of schedule with zero back-and-forth.',
    author: 'Kabir Sharma',
    role: 'YouTube Creator',
    badge: 'Fast Turnaround',
    anim: 'anim-bob',
  },
];

const REVIEWS_ROW_2 = [
  {
    quote: 'Nice work! The bridal commercial looked like a luxury TV campaign.',
    author: 'Maa Bhawani Jewelers',
    role: 'Commercial Ad',
    badge: 'Brand Ad',
    anim: 'anim-tilt',
  },
  {
    quote: 'Insane rhythm and subtitles. Audience watched till the final second.',
    author: 'Devansh Rao',
    role: 'Podcast & Shorts',
    badge: 'High Retention',
    anim: 'anim-pulse',
  },
  {
    quote: 'Color grading gave our raw footage a real cinema look. Worth every rupee.',
    author: 'Vikram Joshi',
    role: 'Short Film',
    badge: 'Color Grade',
    anim: 'anim-bob',
  },
  {
    quote: 'Work good! Turned boring talking-head clips into viral stories.',
    author: 'Philku Brands',
    role: 'Product Explainer',
    badge: 'Viral Hook',
    anim: 'anim-tilt',
  },
];

export default function ClientReviewsSection() {
  const [liveBadgeIdx, setLiveBadgeIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveBadgeIdx((prev) => (prev + 1) % REACTION_CHIPS.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="section-wrap perf-section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow-label">CLIENT REACTIONS &amp; REVIEWS</p>
            <h2 className="section-heading">Words from creators &amp; brands.</h2>
          </div>

          <div className="live-reaction-pop" aria-live="polite">
            <Sparkles size={14} />
            <span key={liveBadgeIdx} className="reaction-pop-text">
              {REACTION_CHIPS[liveBadgeIdx]}
            </span>
          </div>
        </div>
      </div>

      {/* Dual-direction kinetic marquee with varied card animations */}
      <div className="reviews-marquee-wrap">
        <div className="reviews-track track-left">
          {[...REVIEWS_ROW_1, ...REVIEWS_ROW_1].map((item, idx) => (
            <article
              key={`r1-${idx}`}
              className={`review-card dark ${item.anim}`}
            >
              <div className="review-top-row">
                <div className="stars-row" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} size={12} fill="currentColor" />
                  ))}
                </div>
                <span className="mini-tag">{item.badge}</span>
              </div>
              <p className="review-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="review-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-track track-right">
          {[...REVIEWS_ROW_2, ...REVIEWS_ROW_2].map((item, idx) => (
            <article
              key={`r2-${idx}`}
              className={`review-card ${idx % 2 === 0 ? 'contrast' : 'dark'} ${item.anim}`}
            >
              <div className="review-top-row">
                <div className="stars-row" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} size={12} fill="currentColor" />
                  ))}
                </div>
                <span className="mini-tag">{item.badge}</span>
              </div>
              <p className="review-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="review-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
