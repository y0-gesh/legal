import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export default function HomePage() {
  return (
    <div className="site-container">
      <section className="hero-section">
        <span className="hero-badge">Central Legal Repository</span>
        <h1 className="hero-title">{SITE_CONFIG.developerName} Legal & Privacy Center</h1>
        <p className="hero-desc">
          Official privacy policies, terms of service, and data deletion disclosures for all applications
          developed and maintained by <strong>{SITE_CONFIG.developerName}</strong>.
        </p>
      </section>

      <section className="apps-section">
        <div className="app-grid">
          {SITE_CONFIG.apps.map((app) => (
            <article key={app.slug} className="app-card">
              <div className="app-card-header">
                <span className="app-icon">{app.icon}</span>
                <div>
                  <h2 className="app-card-title">{app.name}</h2>
                  <p className="app-pkg">{app.packageName}</p>
                </div>
              </div>
              <p className="app-desc">{app.description}</p>
              <div className="app-links">
                <Link href={`/${app.slug}/`} className="app-btn app-btn-primary">
                  Privacy Policy
                </Link>
                <Link href={`/${app.slug}/terms/`} className="app-btn">
                  Terms
                </Link>
                <Link href={`/${app.slug}/data-deletion/`} className="app-btn">
                  Data Deletion
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Global Shared Guarantees & Boilerplate Sections */}
      <section id="privacy-commitments" className="policy-card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>
          🛡️ Developer Privacy Commitments
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          At {SITE_CONFIG.developerName}, user trust is our foundation. Whether an application is a
          financial tool like Outlexa or a game like Game of Cards, we enforce strict security and privacy
          engineering standards:
        </p>
        <div className="boilerplate-box security-box">
          <h4>Security & Data Protection Standards</h4>
          <ul>
            <li>
              <strong>No Data Brokerage:</strong> We never sell, rent, license, or monetize your personal or
              financial data to advertising brokers, market research firms, or data aggregators.
            </li>
            <li>
              <strong>Privacy by Default:</strong> Applications are designed to request only the permissions
              strictly required to execute user-initiated actions.
            </li>
            <li>
              <strong>Local-First Preference:</strong> Sensitive features (such as local financial logs or
              device notifications) are processed on-device whenever technically feasible.
            </li>
            <li>
              <strong>Secure Transmission:</strong> Any network communication with optional cloud endpoints is
              secured using modern TLS/HTTPS encryption protocols.
            </li>
          </ul>
        </div>
      </section>

      <section id="data-rights" className="policy-card">
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>
          📋 User Rights & Account / Data Deletion
        </h2>
        <div className="boilerplate-box deletion-box">
          <h4>Account & Data Deletion Disclosures</h4>
          <p>
            In compliance with international data privacy standards (GDPR, CCPA) and Google Play / Apple App
            Store developer policies:
          </p>
          <ul>
            <li>
              <strong>On-Device Data:</strong> Because our apps store data locally on your device, you can
              delete your data immediately by clearing the app cache/data in device settings or uninstalling
              the application.
            </li>
            <li>
              <strong>Data Export:</strong> If the app provides export functionality, you can export your
              records at any time directly through the in-app settings.
            </li>
            <li>
              <strong>Support & Cloud Records:</strong> You may request permanent deletion of any associated
              records by emailing{' '}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a> with the subject
              line <code>Data Deletion Request - [App Name]</code>. We will verify and purge all associated
              records within 30 days.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
