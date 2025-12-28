import { type ReactNode, useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import './index.css'

type Stat = { label: string; value: string; caption: string }
type Feature = { title: string; body: string; tag?: string }
type Plan = { name: string; price: string; detail: string; perks: string[]; cta: string; highlight?: boolean }

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Features', path: '/features' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
]

const stats: Stat[] = [
  { label: 'Launch velocity', value: '3x', caption: 'Faster ship cycles' },
  { label: 'Engagement lift', value: '42%', caption: 'Avg. session depth' },
  { label: 'Retention', value: '92%', caption: 'After week two' },
  { label: 'CSAT', value: '4.9/5', caption: 'Across pilot teams' },
]

const featureCards: Feature[] = [
  {
    title: 'Composable sections',
    body: 'Drag-and-drop layouts that keep typography, spacing, and rhythm in sync across every screen size.',
    tag: 'Design system',
  },
  {
    title: 'Live insights',
    body: 'Surface real-time performance, bottlenecks, and user sentiment directly in the hero and CTA flows.',
    tag: 'Analytics',
  },
  {
    title: 'Adaptive theming',
    body: 'Automatically recalibrate contrast, gradients, and illustration glow for bright or dim ambient light.',
    tag: 'Accessibility',
  },
  {
    title: 'Collaboration first',
    body: 'Comment threads, version notes, and approvals are embedded so handoffs stay short and decisions visible.',
    tag: 'Workflows',
  },
]

const roadmaps: Feature[] = [
  {
    title: 'Discovery to delivery, visible',
    body: 'Map every milestone with owners, risk levels, and checkpoints that adapt as scope changes.',
  },
  {
    title: 'Performance with polish',
    body: 'GPU-accelerated gradients, noise textures, and subtle motion that load fast across devices.',
  },
  {
    title: 'Conversion clarity',
    body: 'Guided CTAs, trust signals, and pricing clarity reduce decision friction for new visitors.',
  },
]

const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$24',
    detail: 'For focused teams launching a new idea.',
    perks: ['Up to 3 projects', 'Responsive page templates', 'Email support', 'Analytics snapshot'],
    cta: 'Start free',
  },
  {
    name: 'Growth',
    price: '$68',
    detail: 'For scaling products that need velocity.',
    perks: ['Unlimited pages', 'Collaboration seats', 'Realtime experiments', 'Priority chat support'],
    cta: 'Choose Growth',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Talk to us',
    detail: 'For teams that require control and uptime guarantees.',
    perks: ['Custom SSO & roles', 'Performance budgets', 'Success partner', 'On-call coverage'],
    cta: 'Book a call',
  },
]

type SectionProps = { title: string; eyebrow?: string; description?: string; children: ReactNode }

const Section = ({ title, eyebrow, description, children }: SectionProps) => (
  <section className="section">
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <div>
        <h2>{title}</h2>
        {description && <p className="muted">{description}</p>}
      </div>
    </div>
    {children}
  </section>
)

const Layout = ({ children }: { children: ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="page">
      <div className="background-gradient" aria-hidden />
      <header className="topbar">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <div className="brand-mark">CC</div>
          <div className="brand-text">
            <span>CarbonCrunch</span>
            <small>Launch studio</small>
          </div>
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav ${menuOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link className="btn ghost" to="/about">
            Learn more
          </Link>
          <Link className="btn solid" to="/contact">
            Book a demo
          </Link>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div>
          <div className="brand-mark">CC</div>
          <p className="muted small">Designing momentum for teams that ship with intention.</p>
        </div>
        <div className="footer-grid">
          <div>
            <span className="eyebrow">Product</span>
            <ul>
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
            </ul>
          </div>
          <div>
            <span className="eyebrow">Company</span>
            <ul>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <a href="https://forms.gle/z6XCGvsXPREn7ihA6" target="_blank" rel="noreferrer">
                  Submit work
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="eyebrow">Stay in the loop</span>
            <p className="muted small">Monthly updates on new templates, patterns, and playbooks.</p>
            <div className="inline-form">
              <input aria-label="Email" placeholder="you@team.com" type="email" />
              <button className="btn solid" type="button">
                Join
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

const HomePage = () => {
  const badgeText = useMemo(() => 'Launch-ready in days, not quarters', [])

  return (
    <Layout>
      <section className="hero">
        <div className="hero-copy">
          <div className="pill">{badgeText}</div>
          <h1>
            Bold, responsive landing systems that stay pixel-true from desktop to pocket.
          </h1>
          <p className="muted">
            CarbonCrunch pairs intentional typography, layered gradients, and motion that respects attention. Build pages
            that feel premium on every breakpoint and ship faster with reusable sections.
          </p>
          <div className="hero-actions">
            <Link className="btn solid" to="/contact">
              View live preview
            </Link>
            <Link className="btn ghost" to="/features">
              Explore features
            </Link>
          </div>
          <div className="hero-trust">
            <span className="eyebrow">Trusted by launch teams at</span>
            <div className="pill-row">
              <span className="pill muted">Atlas Labs</span>
              <span className="pill muted">Northwind</span>
              <span className="pill muted">Parallax</span>
              <span className="pill muted">Sienna</span>
            </div>
          </div>
        </div>

        <div className="hero-panel">
          <div className="glow" aria-hidden />
          <div className="panel">
            <div className="panel-header">
              <span className="pill soft">Live preview</span>
              <span className="dot" />
            </div>
            <div className="panel-body">
              <div className="chip-row">
                <span className="chip">Desktop</span>
                <span className="chip">Tablet</span>
                <span className="chip">Mobile</span>
              </div>
              <div className="panel-metrics">
                {stats.map((item) => (
                  <div key={item.label} className="panel-metric">
                    <span className="muted small">{item.label}</span>
                    <strong>{item.value}</strong>
                    <span className="small muted">{item.caption}</span>
                  </div>
                ))}
              </div>
              <div className="panel-footer">
                <p className="muted small">Ready for Vercel, Netlify, or GitHub Pages out of the box.</p>
                <button className="btn ghost" type="button">
                  Generate preview
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Why teams switch"
        title="Design once, adapt everywhere"
        description="Responsive rules, consistent grids, and type scales that remain crisp from widescreen hero states to thumb-friendly stacks."
      >
        <div className="feature-grid">
          {featureCards.map((card) => (
            <article key={card.title} className="card">
              {card.tag && <span className="pill soft">{card.tag}</span>}
              <h3>{card.title}</h3>
              <p className="muted">{card.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Rollout plan"
        title="Confidence from kickoff"
        description="Each milestone keeps typography, contrast, and spacing compliant while shipping quickly."
      >
        <div className="timeline">
          {roadmaps.map((item, idx) => (
            <div key={item.title} className="timeline-item">
              <div className="timeline-badge">0{idx + 1}</div>
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Call to action"
        title="Ready to see it live?"
        description="Share the Figma link, deploy to Vercel or Netlify, and get responsive screens plus screenshots for desktop, tablet, and mobile."
      >
        <div className="cta-panel">
          <div>
            <h3>We replicate first, then refine with you.</h3>
            <p className="muted">
              Pixel-fit recreation, accessible interactions, and clean React + TypeScript code. Additional pages extend the
              system so your product narrative stays cohesive.
            </p>
            <div className="hero-actions">
              <Link className="btn solid" to="/contact">
                Book a walkthrough
              </Link>
              <Link className="btn ghost" to="/pricing">
                View pricing
              </Link>
            </div>
          </div>
          <div className="cta-card">
            <div className="card-top">
              <span className="pill soft">Delivery kit</span>
              <span className="muted small">Includes README + deploy guide</span>
            </div>
            <ul>
              <li>Responsive home + 4 supporting pages</li>
              <li>Type tokens, gradients, and spacing scales</li>
              <li>Vercel/Netlify-ready build configuration</li>
              <li>Screenshot set: desktop, tablet, mobile</li>
            </ul>
          </div>
        </div>
      </Section>
    </Layout>
  )
}

const AboutPage = () => (
  <Layout>
    <Section
      eyebrow="About"
      title="A focused UI studio"
      description="We specialize in translating Figma into production-grade, responsive experiences with tight spacing, nuanced color, and purposeful motion."
    >
      <div className="split">
        <div className="card">
          <h3>Principles</h3>
          <p className="muted">
            Each build respects hierarchy, clarity, and performance. We deliver reusable patterns so your team can extend the system confidently after handoff.
          </p>
          <ul className="list">
            <li>Accessible color and type scales</li>
            <li>Layouts that adapt to handheld and desktop</li>
            <li>Documented decisions in the README</li>
          </ul>
        </div>
        <div className="card">
          <h3>Collaboration</h3>
          <p className="muted">
            Async-friendly updates, recorded previews, and clear checkpoints so you always see progress without hunting through files.
          </p>
          <ul className="list">
            <li>Checkpoint previews on Vercel or Netlify</li>
            <li>Responsive screenshots per milestone</li>
            <li>Clean Git history and linted code</li>
          </ul>
        </div>
      </div>
    </Section>
  </Layout>
)

const FeaturesPage = () => (
  <Layout>
    <Section
      eyebrow="Feature set"
      title="Reusable blocks"
      description="A toolkit of sections that mirror the provided Figma: hero, stats, testimonials, pricing, and CTA modules, all responsive."
    >
      <div className="feature-grid">
        {featureCards.map((card) => (
          <article key={card.title} className="card">
            {card.tag && <span className="pill soft">{card.tag}</span>}
            <h3>{card.title}</h3>
            <p className="muted">{card.body}</p>
          </article>
        ))}
      </div>
    </Section>

    <Section
      eyebrow="Workflow"
      title="Built to extend"
      description="Add new sections without breaking the rhythm. Each breakpoint has guardrails for gutters, padding, and font sizing."
    >
      <div className="timeline">
        {roadmaps.map((item, idx) => (
          <div key={item.title} className="timeline-item">
            <div className="timeline-badge">0{idx + 1}</div>
            <div>
              <h3>{item.title}</h3>
              <p className="muted">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  </Layout>
)

const PricingPage = () => (
  <Layout>
    <Section
      eyebrow="Pricing"
      title="Pick the right pace"
      description="Choose a package that fits your launch timeline. All options include responsive builds, code cleanup, and deployment guidance."
    >
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article key={plan.name} className={`plan ${plan.highlight ? 'is-highlighted' : ''}`}>
            <div className="plan-top">
              <span className="pill soft">{plan.name}</span>
              <h3>{plan.price}</h3>
              <p className="muted">{plan.detail}</p>
            </div>
            <ul className="list">
              {plan.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <button className={`btn ${plan.highlight ? 'solid' : 'ghost'}`} type="button">
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </Section>
  </Layout>
)

const ContactPage = () => (
  <Layout>
    <Section
      eyebrow="Contact"
      title="Tell us about the launch"
      description="Share timelines, the Figma link, and where you want the live preview hosted. We respond within one business day."
    >
      <div className="contact">
        <form className="card form">
          <label>
            <span>Name</span>
            <input name="name" placeholder="Your name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" placeholder="you@company.com" />
          </label>
          <label>
            <span>Project link</span>
            <input name="project" placeholder="Figma or brief URL" />
          </label>
          <label>
            <span>Timeline</span>
            <select name="timeline">
              <option>One week</option>
              <option>Two weeks</option>
              <option>One month</option>
              <option>Flexible</option>
            </select>
          </label>
          <label>
            <span>Notes</span>
            <textarea name="notes" rows={4} placeholder="What matters most for this launch?" />
          </label>
          <button className="btn solid" type="button">
            Send message
          </button>
        </form>
        <div className="card">
          <h3>What happens next</h3>
          <ul className="list">
            <li>We review the Figma link and confirm scope.</li>
            <li>You receive a live preview URL plus screenshots.</li>
            <li>We iterate once with your feedback included.</li>
          </ul>
          <p className="muted small">Prefer async? Drop details in the form and we reply with a short Loom walkthrough.</p>
        </div>
      </div>
    </Section>
  </Layout>
)

const NotFoundPage = () => (
  <Layout>
    <section className="section">
      <h2>Page not found</h2>
      <p className="muted">The page you were looking for has moved. Choose a destination below.</p>
      <div className="hero-actions">
        <Link className="btn solid" to="/">
          Back to home
        </Link>
        <Link className="btn ghost" to="/contact">
          Contact us
        </Link>
      </div>
    </section>
  </Layout>
)

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
)

export default App
