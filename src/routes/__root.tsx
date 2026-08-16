import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { IdentityProvider } from '../lib/identity-context'
import { useState } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'SIDIKBank — Digital Banking Simulator' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Rajdhani:wght@600;700&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const [showCert, setShowCert] = useState(false)
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        <IdentityProvider>{children}</IdentityProvider>
        <footer className="digicert-footer">
          <button className="digicert-badge" onClick={() => setShowCert(true)} aria-label="Lihat sertifikat DigiCert">🔒 digicert</button>
          <div className="digicert-copy">Copyright © 2020 SIDIK Niaga. All right reserved. PT Bank SIDIK Niaga Tbk is licensed & supervised by the Financial Services Authority (Otoritas Jasa Keuangan) & Bank Indonesia and is an insured member of Indonesia Deposit Insurance Corporation (IDIC/LPS).<br/>The maximum deposit amount guaranteed by IDIC/LPS per customer per bank is IDR 2 billion. To find out the IDIC/LPS Guarantee Interest Rate, please access <span>www.lps.go.id</span></div>
        </footer>
        {showCert && <div className="digicert-overlay" onClick={() => setShowCert(false)}><div className="digicert-modal" onClick={(e) => e.stopPropagation()}><button className="digicert-close" onClick={() => setShowCert(false)}>×</button><div className="digicert-head"><div><h2>This site is secure.</h2><p>www.cimbocto.co.id is validated as a secure site for sending and receiving sensitive data.</p></div><strong>🔒 digicert</strong></div><select className="digicert-lang"><option>English</option></select><table><tbody>{[['ENCRYPTED SITE','✓ www.cimbocto.co.id'],['ORGANIZATION NAME','✓ PT Bank SIDIK NIAGA Tbk.'],['LOCATION VERIFIED','✓ BANTEN, INDONESIA'],['TLS/SSL CERTIFICATE','✓ Expires: 09-Oct-2028'],['CERTIFICATE TYPE','✓ DigiCert SSL Certificate'],['REGISTRATION','✓ Confirmed'],['ADDRESS','✓ Confirmed'],['EMAIL ADDRESS','✓ Confirmed'],['DOMAIN OWNERSHIP','✓ Confirmed'],['WARRANTY LEVEL','✓ $1.75 million USD'],['VERIFIED CUSTOMER','✓ 4+ years'],['MALWARE SCAN','✓ Last scanned: 28-Jul-2028']].map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table><div className="digicert-bottom">©2028, DigiCert Inc., All rights reserved.<strong>digicert</strong></div></div></div>}
        <Scripts />
      </body>
    </html>
  )
}
