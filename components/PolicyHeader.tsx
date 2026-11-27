import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';
import { PolicyMetadata } from '@/lib/markdown';
import PrintButton from './PrintButton';

interface PolicyHeaderProps {
  meta: PolicyMetadata;
  appSlug: string;
  activeDoc: 'privacy' | 'terms' | 'data-deletion';
}

export default function PolicyHeader({ meta, appSlug, activeDoc }: PolicyHeaderProps) {
  const app = SITE_CONFIG.apps.find((a) => a.slug === appSlug);
  const appName = meta.app_name || app?.name || appSlug;
  const packageName = meta.package_name || app?.packageName;
  const effectiveDate = meta.effective_date || app?.effectiveDate;

  return (
    <div>
      <div className="policy-breadcrumbs">
        <Link href="/">← All Apps</Link>
        <span>/</span>
        <span className="crumb-current">{appName}</span>
      </div>

      <header className="policy-header">
        <div className="policy-header-badge">{meta.doc_type || 'Legal Document'}</div>
        <h1 className="policy-title">{meta.title}</h1>
        <p className="policy-subtitle">{appName}</p>

        <div className="policy-meta-grid">
          {packageName && (
            <div className="meta-item">
              <span className="meta-label">Package Name</span>
              <span className="meta-value">
                <code>{packageName}</code>
              </span>
            </div>
          )}
          {effectiveDate && (
            <div className="meta-item">
              <span className="meta-label">Effective Date</span>
              <span className="meta-value">{effectiveDate}</span>
            </div>
          )}
          <div className="meta-item">
            <span className="meta-label">Developer</span>
            <span className="meta-value">{SITE_CONFIG.developerName}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Contact</span>
            <span className="meta-value">
              <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>
            </span>
          </div>
        </div>

        <nav className="sub-nav-tabs">
          <Link
            href={`/${appSlug}/`}
            className={`tab-link ${activeDoc === 'privacy' ? 'active' : ''}`}
          >
            Privacy Policy
          </Link>
          <Link
            href={`/${appSlug}/terms/`}
            className={`tab-link ${activeDoc === 'terms' ? 'active' : ''}`}
          >
            Terms of Service
          </Link>
          <Link
            href={`/${appSlug}/data-deletion/`}
            className={`tab-link ${activeDoc === 'data-deletion' ? 'active' : ''}`}
          >
            Data Deletion
          </Link>
        </nav>
      </header>

      <div className="policy-actions">
        <PrintButton />
      </div>
    </div>
  );
}
