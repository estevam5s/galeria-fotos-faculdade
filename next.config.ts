import type { NextConfig } from 'next'
const vps = 'https://www.estevamsouza.com.br', medidor = 'https://sistemas.estevamsouza.com.br'
const csp = ["default-src 'self'", `img-src 'self' data: ${vps}`, `media-src 'self' ${vps}`, "style-src 'self' 'unsafe-inline'", `script-src 'self' 'unsafe-inline' ${medidor}`, `connect-src 'self' ${medidor} ${vps}`, "font-src 'self'", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'"].join('; ')
export default {
  poweredByHeader: false,
  redirects: async () => [{ source: '/privacidade', destination: '/legal/privacidade', permanent: true }],
  headers: async () => [{ source: '/:p*', headers: [{ key: 'Content-Security-Policy', value: csp }, { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] }],
} satisfies NextConfig
