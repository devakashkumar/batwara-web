import { useEffect, useState, useRef, useCallback } from 'react'

// ═══════════════════════════════════════════
// BATWARA — Landing Page
// ═══════════════════════════════════════════
const DOWNLOAD_URL = "https://appsenjoy.com/f/Mh2aMkYGYN/batwara-1-0-0";
const GITHUB_URL = "https://github.com/devakashkumar/batwara-web";

const FEATURES = [
  {
    icon: '₹',
    title: 'INTEGER PAISE MATH',
    desc: 'Every rupee is tracked as integer paise. Zero floating-point errors. Zero rounding discrepancies. Mathematically perfect splits across all devices.',
  },
  {
    icon: '÷',
    title: 'LARGEST REMAINDER SPLITS',
    desc: 'Hamilton/Vinton method guarantees every paisa is accounted for. No money disappears into rounding voids — the sum always matches the total.',
  },
  {
    icon: '⊘',
    title: 'CREATOR-ONLY EDITS',
    desc: 'Only the person who logged an expense can edit or delete it. Everyone else can flag disputes with notes — a tamper-proof system by design.',
  },
  {
    icon: '⇄',
    title: 'DIRECT UPI PAYMENTS',
    desc: 'Tap to open Google Pay, PhonePe, or Paytm with pre-filled amount and recipient. One-tap settle up. No copy-pasting account numbers.',
  },
  {
    icon: 'Σ',
    title: 'REAL-TIME BALANCES',
    desc: 'Greedy debt simplification reduces N(N-1)/2 pairwise debts down to at most N-1 transactions. See who owes whom — instantly.',
  },
  {
    icon: '¶',
    title: 'IMMUTABLE AUDIT LOG',
    desc: 'Every edit, settlement, dispute, and join event is permanently logged. Auto-expires after 7–15 days, except starred entries you pin forever.',
  },
]

const STEPS = [
  {
    num: '01',
    title: 'SIGN IN WITH GOOGLE',
    desc: 'One-tap passwordless authentication. Set your display name and optional UPI ID.',
  },
  {
    num: '02',
    title: 'CREATE OR JOIN A GROUP',
    desc: 'Start a new bachelor pad group or join via 6-character code, QR scan, or deep link.',
  },
  {
    num: '03',
    title: 'LOG EXPENSES',
    desc: 'Add bills with category, multiple payers, equal or custom splits. Integer paise precision.',
  },
  {
    num: '04',
    title: 'SETTLE UP VIA UPI',
    desc: 'See simplified debts. Tap to pay through your favorite UPI app. Confirm receipt in-app.',
  },
]

const TECH_STACK = [
  { name: 'Flutter & Dart 3', desc: 'Cross-platform UI framework' },
  { name: 'Firebase Auth', desc: 'Google Sign-In only' },
  { name: 'Realtime Database', desc: 'Live sync & offline cache' },
  { name: 'Riverpod', desc: 'Reactive state management' },
  { name: 'GoRouter', desc: 'Declarative navigation' },
  { name: 'fl_chart', desc: 'Interactive pie charts' },
  { name: 'mobile_scanner', desc: 'QR code camera scanning' },
  { name: 'Firebase Spark Tier', desc: 'Zero cost. No Cloud Functions' },
]

const SPLIT_DEMO = {
  total: '₹2,500.00',
  title: 'D-MART GROCERIES',
  people: [
    { name: 'Rohan', initials: 'RS', color: '#FF4F1F', amount: '₹834', extra: '+1p' },
    { name: 'Ashish', initials: 'AK', color: '#3DD27A', amount: '₹833', extra: '' },
    { name: 'Tushar', initials: 'TS', color: '#5B8DEF', amount: '₹833', extra: '' },
  ],
}

function useScrollReveal() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    document.querySelectorAll('.reveal').forEach((el) => {
      observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])
}

function Preloader({ onDone }: { onDone: () => void }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true)
      setTimeout(onDone, 600)
    }, 3000)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className={`preloader ${hidden ? 'hidden' : ''}`}>
      <img src="/assets/logo.jpg" alt="Batwara Logo" className="preloader-logo" />
      <div className="preloader-brand">BATWARA</div>
      <div className="preloader-tagline">
        <span>SPLIT ROOMMATE EXPENSES WITHOUT THE DRAMA.</span>
        <span>INTEGER-ACCURATE MATH • TAMPER-PROOF HISTORY</span>
      </div>
      <div className="preloader-bar-track">
        <div className="preloader-bar-fill" />
      </div>
    </div>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a className="nav-logo" href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <img src="/assets/logo.jpg" alt="B" className="nav-logo-img" />
        <span className="nav-logo-text">BATWARA</span>
      </a>
      <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        <li><a className="nav-link" onClick={() => scrollTo('features')}>FEATURES</a></li>
        <li><a className="nav-link" onClick={() => scrollTo('how-it-works')}>HOW IT WORKS</a></li>
        <li><a className="nav-link" onClick={() => scrollTo('tech')}>TECH</a></li>
        <li><a className="nav-cta" href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">GET THE APP</a></li>
      </ul>
      <button className="nav-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <span className="hero-eyebrow">FOR BACHELOR ROOMMATES</span>
      <h1 className="hero-title">
        SPLIT BILLS<span className="accent">.</span><br />
        NOT FRIENDSHIPS<span className="accent">.</span>
      </h1>
      <p className="hero-subtitle">
        The roommate expense splitter that gets math right — down to the last paisa. 
        No rounding errors. No drama. No server costs.
      </p>
      <div className="hero-actions">
        <a className="btn-primary" href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
          DOWNLOAD APP
        </a>
        <a className="btn-secondary" href="#features">
          SEE FEATURES
        </a>
      </div>
      <div className="hero-scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}

function PhoneShowcase() {
  return (
    <section className="section reveal">
      <div className="phone-showcase">
        <div>
          <div className="phone-frame">
            <div className="phone-notch" />
            <img src="/assets/screenshot-home.jpg" alt="Batwara Home Screen" className="phone-screen" />
          </div>
          <p className="phone-label">HOME — YOUR GROUPS</p>
        </div>
        <div>
          <div className="phone-frame">
            <div className="phone-notch" />
            <img src="/assets/screenshot-group.jpg" alt="Batwara Group View" className="phone-screen" />
          </div>
          <p className="phone-label">GROUP — EXPENSES VIEW</p>
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="section" id="features">
      <div className="features-header reveal">
        <p className="section-eyebrow">CORE FEATURES</p>
        <h2 className="section-title">ENGINEERED FOR<br />PRECISION & TRUST</h2>
        <p className="section-subtitle">
          Every design decision in Batwara serves one goal — eliminate financial friction between roommates.
        </p>
      </div>

      <div className="features-grid">
        {FEATURES.map((f, i) => (
          <div key={i} className="feature-card reveal">
            <span className="feature-number">{String(i + 1).padStart(2, '0')}</span>
            <span className="feature-icon">{f.icon}</span>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="split-demo reveal">
        <div className="split-demo-header">
          <span className="split-demo-title">{SPLIT_DEMO.title}</span>
          <span className="split-demo-total">
            <span className="currency">₹</span>2,500.00
          </span>
        </div>
        {SPLIT_DEMO.people.map((p, i) => (
          <div key={i} className="split-row">
            <div className="split-person">
              <div className="split-avatar" style={{ background: p.color }}>
                {p.initials}
              </div>
              <span className="split-name">{p.name}</span>
            </div>
            <span className="split-amount">
              {p.amount}
              {p.extra && <span className="split-remainder">{p.extra}</span>}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="features-header reveal">
        <p className="section-eyebrow">HOW IT WORKS</p>
        <h2 className="section-title">FOUR STEPS.<br />ZERO FRICTION.</h2>
      </div>

      <div className="steps-grid reveal">
        {STEPS.map((s, i) => (
          <div key={i} className="step-card">
            <div className="step-number">{s.num}</div>
            <h3 className="step-title">{s.title}</h3>
            <p className="step-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function StatsBanner() {
  return (
    <section className="section reveal">
      <div className="stats-banner">
        <div className="stat-item">
          <div className="stat-value">
            0<span className="accent">.</span>00
          </div>
          <div className="stat-label">ROUNDING ERRORS</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            100<span className="accent">%</span>
          </div>
          <div className="stat-label">INTEGER PAISE MATH</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            <span className="accent">₹</span>0
          </div>
          <div className="stat-label">SERVER COST</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            36
          </div>
          <div className="stat-label">UNIT TESTS PASSING</div>
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section className="section" id="tech">
      <div className="features-header reveal">
        <p className="section-eyebrow">TECHNOLOGY</p>
        <h2 className="section-title">BUILT WITH<br />MODERN STACK</h2>
        <p className="section-subtitle">
          Flutter + Firebase Spark tier. No Cloud Functions. No paid APIs.
          Everything runs client-side with atomic multi-path updates.
        </p>
      </div>

      <div className="tech-grid reveal">
        {TECH_STACK.map((t, i) => (
          <div key={i} className="tech-item">
            <div className="tech-name">{t.name}</div>
            <div className="tech-desc">{t.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function CtaSection() {
  return (
    <section className="cta-section" id="download">
      <div className="reveal">
        <p className="section-eyebrow">FREE & OPEN</p>
        <h2 className="cta-title">
          STOP FIGHTING<br />
          OVER <span style={{ color: 'var(--accent)' }}>MONEY</span>.
        </h2>
        <p className="cta-subtitle">
          Download Batwara and settle expenses the clean way.
          Built for Indian bachelor roommates who want zero drama.
        </p>
        <div className="hero-actions" style={{ opacity: 1 }}>
          <a className="btn-primary" href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
            DOWNLOAD APK
          </a>
          <a className="btn-secondary" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            VIEW ON GITHUB
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">BATWARA</div>
          <p className="footer-brand-tagline">
            The roommate expense splitter that runs on integer math, 
            Firebase Spark tier, and zero trust in floating point.
          </p>
        </div>
        <div className="footer-col">
          <div className="footer-col-title">PRODUCT</div>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">Download</a>
        </div>
        <div className="footer-col">
          <div className="footer-col-title">RESOURCES</div>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#">Documentation</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">
          © {new Date().getFullYear()} BATWARA. All rights reserved.
        </span>
        <span className="footer-badge">SPARK TIER • ₹0 COST</span>
      </div>
    </footer>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useScrollReveal()

  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <div className={`page-container ${loaded ? 'visible' : ''}`}>
        <Nav />
        <Hero />
        <PhoneShowcase />
        <div className="section-divider" />
        <Features />
        <div className="section-divider" />
        <HowItWorks />
        <div className="section-divider" />
        <StatsBanner />
        <div className="section-divider" />
        <TechStack />
        <div className="section-divider" />
        <CtaSection />
        <Footer />
      </div>
    </>
  )
}
