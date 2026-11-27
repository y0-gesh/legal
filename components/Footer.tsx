import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-top">
          <div className="footer-col">
            <h3>{SITE_CONFIG.developerName}</h3>
            <p>Committed to user privacy, transparent data practices, and security-first mobile engineering.</p>
            <p className="footer-contact">
              <strong>Support:</strong>{' '}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>
            </p>
          </div>
          <div className="footer-col">
            <h4>Applications</h4>
            <ul>
              {SITE_CONFIG.apps.map((app) => (
                <li key={app.slug}>
                  <Link href={`/${app.slug}/`}>
                    {app.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal & Compliance</h4>
            <ul>
              <li>
                <Link href="/#privacy-commitments">Privacy Commitments</Link>
              </li>
              <li>
                <Link href="/#security-standards">Security Standards</Link>
              </li>
              <li>
                <Link href="/#data-rights">Data Rights & Deletion</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} {SITE_CONFIG.developerName}. All rights reserved.</p>
          <p className="footer-note">
            These legal documents are maintained centrally and apply to apps published under the{' '}
            {SITE_CONFIG.developerName} developer account.
          </p>
        </div>
      </div>
    </footer>
  );
}
