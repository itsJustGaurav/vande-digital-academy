import { contact } from './siteData.js'

export const SITE_URL = 'https://academy.vandedigital.com'
export const DEFAULT_SHARE_IMAGE = '/vande-digital-logo-wide.jpeg'

export function getCanonicalUrl(pathname) {
  const normalizedPath = pathname === '/' ? '' : pathname.replace(/\/+$/, '')
  return `${SITE_URL}${normalizedPath || '/'}`
}

export const organizationSchema = {
  '@type': 'EducationalOrganization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Vande Digital Academy',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/vande-digital-logo-wide.jpeg`,
    width: 620,
    height: 500,
  },
  telephone: contact.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '24, Pal Link Rd, Kamla Nehru Nagar, Shyam Nagar',
    addressLocality: 'Jodhpur',
    addressRegion: 'Rajasthan',
    postalCode: '342008',
    addressCountry: 'IN',
  },
  sameAs: [contact.linkedin],
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Vande Digital Academy',
  url: SITE_URL,
  publisher: { '@id': organizationSchema['@id'] },
}
