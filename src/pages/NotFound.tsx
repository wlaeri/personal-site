export function NotFound() {
  return (
    <section className="hero wrap" aria-labelledby="page-title">
      <p className="eyebrow">404</p>
      <h1 id="page-title">That page doesn’t exist.</h1>
      <p className="lede">The link may be old, or the address mistyped.</p>
      <div className="cta-row">
        <a className="btn btn-primary" href="/">
          Go to the homepage
        </a>
        <a className="btn btn-secondary" href="/roadmap">
          See the Raise-Ready Roadmap
        </a>
      </div>
    </section>
  )
}
