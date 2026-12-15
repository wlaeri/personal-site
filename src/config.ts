// Single source of truth for prices, contact details and external links.
export const SITE_URL = 'https://willlaeri.com'

export const PRICES = {
  roadmap: '$15,000',
  diagnostic: '$950',
  retainer: '$3,000/mo (~6 hrs) to $5,000–$6,000/mo (12–16 hrs)',
} as const

export const EMAIL = 'will@willlaeri.com'

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/will-laeri',
  github: 'https://github.com/wlaeri',
  blog: 'https://blog.willlaeri.com',
  resume: '/resume.pdf',
} as const

const MAIL_SUBJECT = 'Roadmap / diagnostic inquiry'
const MAIL_BODY = [
  'What the business does:',
  '',
  '',
  "What's working:",
  '',
  '',
  'What breaks in the next six months:',
  '',
].join('\n')

export const MAILTO_INQUIRY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  MAIL_SUBJECT,
)}&body=${encodeURIComponent(MAIL_BODY)}`
