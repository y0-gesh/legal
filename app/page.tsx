import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export default function HomePage() {
  const currentYear = new Date().getFullYear();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <div className="container">
      <header>
        <div className="brand">
          <span className="brand-name">{SITE_CONFIG.developerName}</span>
        </div>
        <h1>Legal &amp; Privacy Documents</h1>
        <p className="last-updated">
          Independent privacy policies, terms of service, and data deletion disclosures.
        </p>
      </header>

      <main className="markdown-body">
        {SITE_CONFIG.apps.map((app) => (
          <section key={app.slug} style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              {app.iconUrl ? (
                <img
                  src={`${basePath}${app.iconUrl}`}
                  alt={`${app.name} Logo`}
                  width={28}
                  height={28}
                  style={{ borderRadius: '6px', objectFit: 'cover' }}
                />
              ) : (
                <span>{app.icon}</span>
              )}
              <span>{app.name}</span>
            </h2>
            <ul>
              <li>
                <Link href={app.privacyUrl || `/${app.slug}/`}>Privacy Policy</Link>
              </li>
              <li>
                <Link href={`/${app.slug}/terms/`}>Terms of Service</Link>
              </li>
              <li>
                <Link href={`/${app.slug}/data-deletion/`}>Data Deletion</Link>
              </li>
            </ul>
          </section>
        ))}

        <section>
          <h2>Contact</h2>
          <p>
            For questions or support regarding any application, contact:{' '}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>
          </p>
        </section>
      </main>

      <footer>
        <p>&copy; {currentYear} {SITE_CONFIG.developerName}. All rights reserved.</p>
      </footer>
    </div>
  );
}
