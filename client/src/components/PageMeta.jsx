import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import {
  DEFAULT_SHARE_IMAGE,
  getCanonicalUrl,
  organizationSchema,
  SITE_URL,
  websiteSchema,
} from '../data/seo.js'

export default function PageMeta({
  title,
  description,
  image = DEFAULT_SHARE_IMAGE,
  imageAlt = 'Vande Digital Academy for practical digital skills in Jodhpur',
  type = 'website',
  noIndex = false,
  structuredData,
}) {
  const { pathname } = useLocation()
  const fullTitle = `${title} | Vande Digital Academy`
  const canonicalUrl = getCanonicalUrl(pathname)
  const imageUrl = new URL(image, SITE_URL).href
  const graph = [
    organizationSchema,
    ...(pathname === '/' ? [websiteSchema] : []),
    ...(structuredData ? [structuredData] : []),
  ]
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    .replace(/</g, '\\u003c')

  return (
    <>
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:site_name" content="Vande Digital Academy" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content={type} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:alt" content={imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={imageUrl} />
      </Helmet>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  )
}
