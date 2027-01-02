import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/galeria'
export default (): MetadataRoute.Robots => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` })
