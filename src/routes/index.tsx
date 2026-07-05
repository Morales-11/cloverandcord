import { createFileRoute } from '@tanstack/react-router'
import {
  CalendarCheck,
  Check,
  HeartHandshake,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const stories = [
  {
    names: 'Mara + Inez',
    detail: 'Met at a listening-room dinner after both chose "quiet ambition" as a non-negotiable.',
  },
  {
    names: 'Theo + Sal',
    detail: 'Their first date was a Saturday market walk planned around shared rituals, not small talk.',
  },
  {
    names: 'Priya + Camille',
    detail: 'Matched after a coach noticed they described home in exactly the same way.',
  },
]

const steps = [
  'Private profile review with a real matchmaker',
  'Intent, values, pace, and lifestyle mapping',
  'Curated introductions with date prompts',
  'Post-date feedback that improves every match',
]

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f2ea] text-[#241f1b]">
      <section className="hero-shell">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand-mark" href="#top" aria-label="Clover & Cord home">
            <span>C&C</span>
          </a>
          <div className="nav-links">
            <a href="#process">Process</a>
            <a href="#stories">Stories</a>
            <a href="#apply">Apply</a>
          </div>
        </nav>

        <div id="top" className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Private dating for intentional people</p>
            <h1>Clover & Cord</h1>
            <p className="hero-lede">
              A human-led dating studio for people who want depth, chemistry,
              and a little more care than an app can offer.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#apply">
                Apply privately
              </a>
              <a className="secondary-button" href="#process">
                See the process
              </a>
            </div>
          </div>

          <div className="portrait-stage" aria-label="Curated dating collage">
            <div className="portrait-card main-portrait">
              <img
                src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1000&q=85"
                alt="Two people laughing together during an outdoor date"
              />
            </div>
            <div className="floating-note note-one">
              <Sparkles size={18} />
              <span>72-hour introduction review</span>
            </div>
            <div className="floating-note note-two">
              <ShieldCheck size={18} />
              <span>Identity-aware screening</span>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label="Service highlights">
        <div>
          <strong>308</strong>
          <span>curated introductions hosted last year</span>
        </div>
        <div>
          <strong>41</strong>
          <span>neighborhood date partners</span>
        </div>
        <div>
          <strong>6</strong>
          <span>monthly salons for members</span>
        </div>
      </section>

      <section id="process" className="process-section">
        <div className="section-heading">
          <p className="eyebrow">How it works</p>
          <h2>Less swiping. More signal.</h2>
        </div>
        <div className="process-layout">
          <div className="process-panel">
            <HeartHandshake size={30} />
            <h3>Matchmaking with memory</h3>
            <p>
              Every conversation, boundary, and spark is tracked by a real team
              so each introduction gets sharper instead of noisier.
            </p>
          </div>
          <ol className="step-list">
            {steps.map((step) => (
              <li key={step}>
                <Check size={18} />
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="stories" className="stories-section">
        <div className="section-heading">
          <p className="eyebrow">Recent matches</p>
          <h2>Real dates, built around real texture.</h2>
        </div>
        <div className="story-grid">
          {stories.map((story) => (
            <article className="story-card" key={story.names}>
              <MessageCircleHeart size={24} />
              <h3>{story.names}</h3>
              <p>{story.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="membership-section" aria-label="Membership options">
        <div className="membership-copy">
          <p className="eyebrow">Membership</p>
          <h2>Choose the pace that matches your life.</h2>
          <p>
            Start with a private intake, then select a monthly cadence for
            introductions, coaching, and hosted events.
          </p>
        </div>
        <div className="membership-grid">
          <article>
            <UsersRound size={24} />
            <h3>Quiet Search</h3>
            <p>One curated introduction each month with thoughtful feedback.</p>
          </article>
          <article>
            <CalendarCheck size={24} />
            <h3>Social Circle</h3>
            <p>Introductions plus members-only dinners, walks, and salons.</p>
          </article>
          <article>
            <ShieldCheck size={24} />
            <h3>Concierge</h3>
            <p>High-touch search, date planning, and profile strategy.</p>
          </article>
        </div>
      </section>

      <section id="apply" className="apply-section">
        <div className="apply-copy">
          <p className="eyebrow">Private intake</p>
          <h2>Tell us what you are looking for.</h2>
          <p>
            The first conversation is used to understand intent, availability,
            safety preferences, and whether the studio is the right fit.
          </p>
        </div>
        <form className="intake-form" name="dating-intake">
          <label>
            Name
            <input type="text" name="name" placeholder="Ari Morgan" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="ari@example.com" />
          </label>
          <label>
            City
            <input type="text" name="city" placeholder="Portland" />
          </label>
          <label>
            What should we know?
            <textarea
              name="message"
              placeholder="Share your pace, values, and what has been missing from dating."
            />
          </label>
          <button type="submit">Request an intake</button>
        </form>
      </section>
    </main>
  )
}
