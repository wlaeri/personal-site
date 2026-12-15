import { EMAIL, MAILTO_INQUIRY, PRICES } from '../config'

export function Contact() {
  return (
    <section className="hero wrap" aria-labelledby="page-title">
      <p className="eyebrow">Contact</p>
      <h1 id="page-title">Let’s talk about your platform.</h1>
      <p className="lede">
        Tell me what the business does, what’s working, and what breaks in the next six months. The usual first step is
        a paid diagnostic — {PRICES.diagnostic} for 90 minutes plus a written memo, credited in full toward a roadmap if
        we proceed.
      </p>

      <div className="contact-card">
        <p className="label">Email</p>
        <p className="contact-email">{EMAIL}</p>
        <a className="btn btn-primary" href={MAILTO_INQUIRY}>
          Email me about a diagnostic
        </a>
        {/* TODO(booking): add the booking link / scheduler button here once a booking URL exists. No third-party embed in Batch 1. */}
      </div>
    </section>
  )
}
