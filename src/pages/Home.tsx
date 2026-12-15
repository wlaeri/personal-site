import { LINKS } from '../config'

const FIT_FOR = [
  'You have customers, revenue, or funding.',
  'Operational complexity is outgrowing spreadsheets, a founder-built prototype, or a dev shop nobody internally can evaluate.',
  'You’re raising in the next 6–9 months, just closed a round, or just signed an enterprise customer whose requirements exceed what you have.',
  'There’s no technical co-founder, CTO, or VP Eng to own it.',
]

const FIT_NOT_FOR = [
  'Idea-stage or pre-revenue founders looking for a cheap MVP.',
  'Anyone shopping for the lowest-cost dev shop or staff augmentation.',
  'Anything that conflicts with my work in distributed energy.',
]

const PROOF = [
  'Designed the roadmap and built the core platform for a housing-stability company that went on to raise a $20M Series A (Aquiline / Flare Capital co-led, June 2026).',
  'Platforms handling 40M+ devices and 2.5M+ daily API requests.',
  'Engineering teams of 20+ across fintech, real estate, and mortgage tech, including systems supporting $1B+ in monthly origination.',
  'Currently Principal Software Architect at Texture, building distributed energy-grid infrastructure.',
]

export function Home() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="page-title">
        <p className="eyebrow">Fractional CTO &amp; Senior Technical Advisor</p>
        <h1 id="page-title">The business works. Does the technology?</h1>
        <p className="lede">
          I help funded, growing companies without a technical co-founder turn a business that works into a platform
          that scales. I design the technology roadmap investors can diligence — then build the core software platform
          it describes.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="/roadmap">
            See the Raise-Ready Roadmap
          </a>
          <a className="btn btn-secondary" href="/contact">
            Book a paid diagnostic
          </a>
        </div>
      </section>

      <section className="proof wrap" aria-labelledby="proof-title">
        <h2 id="proof-title" className="label">
          Track record
        </h2>
        <ul className="proof-list">
          {PROOF.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="fit-title">
        <h2 id="fit-title" className="section-title">
          Is this a fit?
        </h2>
        <div className="fit-grid">
          <div className="fit-card">
            <h3>Who this is for</h3>
            <ul className="fit-list">
              {FIT_FOR.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="fit-card fit-card-muted">
            <h3>Who this is not for</h3>
            <ul className="fit-list fit-list-not">
              {FIT_NOT_FOR.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="fit-note">If that’s you, I’ll happily point you somewhere better.</p>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="how-title">
        <h2 id="how-title" className="section-title">
          How it works
        </h2>
        <ol className="steps">
          <li className="step">
            <h3>
              <a href="/roadmap">Raise-Ready Technology Roadmap</a>
            </h3>
            <p className="step-meta">2–3 weeks · fixed fee</p>
            <p>
              Architecture, build plan, honest costs, hiring plan, and the investor-ready summary for your data room.{' '}
              <a href="/roadmap">See what’s included</a>
            </p>
          </li>
          <li className="step">
            <h3>Core Platform Build</h3>
            <p className="step-meta">8–16 weeks · milestone-based</p>
            <p>I lead the build; you own the code, cloud accounts, and documentation from day one.</p>
          </li>
          <li className="step">
            <h3>Fractional CTO Advisory</h3>
            <p className="step-meta">Light monthly retainer</p>
            <p>Roadmap stewardship, architecture calls, vendor oversight, and technical hiring.</p>
          </li>
        </ol>
      </section>

      <section className="section wrap about" aria-labelledby="about-title">
        <h2 id="about-title" className="section-title">
          About
        </h2>
        <div className="about-body">
          <img
            className="headshot"
            src="/headshot.jpg"
            srcSet="/headshot.jpg 1x, /headshot@2x.jpg 2x"
            width={160}
            height={160}
            alt="Portrait of Will Laeri"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p>
              I’m Will — a software architect and engineering leader in Jupiter, Florida. I’ve scaled engineering teams
              across fintech, real estate, and mortgage tech, and I design and build AI-native systems. I apply
              time-honored engineering tools and best practices to solve business problems. I write occasionally at{' '}
              <a href={LINKS.blog}>blog.willlaeri.com</a>.
            </p>
            <img className="signature" src="/signature.svg" alt="" aria-hidden="true" width={200} height={46} />
          </div>
        </div>
      </section>
    </>
  )
}
