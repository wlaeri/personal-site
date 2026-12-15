import { MAILTO_INQUIRY, PRICES } from '../config'

const DELIVERABLES = [
  'Current-state assessment: what exists, what’s real, what’s risk.',
  'Target architecture for the core platform — diagram plus written rationale, boring-and-reliable technology choices, build-vs-buy per component.',
  'Data model and integration map for the systems your business runs on.',
  'Infrastructure, security, and compliance posture written to survive investor and enterprise-customer diligence.',
  'Phased build plan: milestones, timeline, honest cost ranges per phase.',
  'Hiring plan: your first 3–5 technical roles, in order, with interview bars.',
  'Investor-ready summary: the 2–3 pages for your data room, plus prep for the technical questions investors actually ask.',
]

const FAQ = [
  {
    q: 'We were going to hire a dev shop.',
    a: 'Shops build what you spec. Who writes the spec, judges the architecture, and owns it when they leave? The roadmap is that work — do it first, with whoever builds it.',
  },
  {
    q: 'We need a full-time CTO instead.',
    a: 'Maybe eventually. A roadmap now makes that hire cheaper and better: they inherit a plan instead of spending six months inventing one. The hiring bar for the role is in the deliverables.',
  },
  {
    q: 'Do you take equity?',
    a: 'Cash is the default. Equity only alongside cash, and only in companies I’d genuinely bet on.',
  },
]

export function Roadmap() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="page-title">
        <p className="eyebrow">Fixed-scope engagement</p>
        <h1 id="page-title">Raise-Ready Technology Roadmap</h1>
        <p className="price-line">
          <strong>{PRICES.roadmap} fixed</strong> · 2–3 weeks
        </p>
        <p className="lede">
          Know exactly what to build, what it costs, and in what order — and be able to defend all three in investor
          diligence.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="/contact">
            Book the diagnostic
          </a>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="deliverables-title">
        <h2 id="deliverables-title" className="section-title">
          What you get
        </h2>
        <ol className="deliverables">
          {DELIVERABLES.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ol>
      </section>

      <section className="section wrap" aria-labelledby="fitcheck-title">
        <h2 id="fitcheck-title" className="section-title">
          Fit check
        </h2>
        <p className="body-lg">
          This is for you if: you’ve raised seed/Series A in the last year or raise in the next 6–9 months (or you’re
          profitable at roughly $1–10M revenue); you’re 5–75 people with a software team of 0–5; and software is becoming
          the core of the operation. It’s not for pre-revenue ideas, cheapest-quote shopping, or nonprofits.
        </p>
      </section>

      <section className="section wrap" aria-labelledby="options-title">
        <h2 id="options-title" className="visually-hidden">
          Other ways to work together
        </h2>
        <div className="fit-grid">
          <div className="fit-card">
            <h3>Start smaller: paid diagnostic — {PRICES.diagnostic}</h3>
            <p>
              90 minutes on your platform, roadmap, or diligence prep, plus a written memo. Credited in full toward a
              roadmap if we proceed. It’s also how we both find out whether we’re a fit before either of us commits.
            </p>
          </div>
          <div className="fit-card fit-card-muted">
            <h3>Advisory retainer</h3>
            <p>After a roadmap or build: {PRICES.retainer}, hour caps in writing.</p>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="faq-title">
        <h2 id="faq-title" className="section-title">
          Questions
        </h2>
        <dl className="faq">
          {FAQ.map(({ q, a }) => (
            <div key={q} className="faq-item">
              <dt>“{q}”</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="closing wrap" aria-labelledby="next-title">
        <h2 id="next-title" className="section-title">
          Next step
        </h2>
        <p className="body-lg">Tell me what the business does, what’s working, and what breaks in the next six months.</p>
        <div className="cta-row">
          <a className="btn btn-primary" href="/contact">
            Book the diagnostic
          </a>
          <a className="btn btn-secondary" href={MAILTO_INQUIRY}>
            Email me
          </a>
        </div>
      </section>
    </>
  )
}
