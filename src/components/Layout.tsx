import type { ReactNode } from 'react'
import { EMAIL, LINKS } from '../config'

type NavItem = { href: string; label: string }

const NAV: NavItem[] = [
  { href: '/roadmap', label: 'Roadmap' },
  { href: LINKS.blog, label: 'Writing' },
  { href: '/contact', label: 'Contact' },
]

export function Layout({ current, children }: { current: string; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="/" aria-current={current === '/' ? 'page' : undefined}>
            Will Laeri
          </a>
          <nav aria-label="Primary">
            <ul className="nav-list">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} aria-current={current === item.href ? 'page' : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <ul className="footer-links">
            <li>
              <a href={LINKS.linkedin} rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={LINKS.github} rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={LINKS.blog}>Writing</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>Email</a>
            </li>
            <li>
              <a href={LINKS.resume}>Resume (PDF)</a>
            </li>
          </ul>
          <p className="footer-meta">© {new Date().getFullYear()} Will Laeri LLC · Jupiter, Florida</p>
        </div>
      </footer>
    </>
  )
}
