import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Uptime SLA Reporter — Generate SLA Compliance Reports',
  description: 'Monitor API endpoints and generate professional SLA compliance reports for your enterprise clients. Automated uptime tracking, response time analytics, and branded PDF reports.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c15a1920-c00e-4731-9aeb-42a248ddf80f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
