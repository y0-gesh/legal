import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <div className="brand">
          <Link href="/" className="brand-link">
            <span className="brand-icon">🛡️</span>
            <span className="brand-name">{SITE_CONFIG.developerName}</span>
            <span className="brand-badge">Legal Center</span>
          </Link>
        </div>
        <nav className="site-nav">
          <Link href="/" className="nav-link">
            All Apps
          </Link>
          <div className="nav-dropdown">
            <button className="nav-dropbtn" aria-haspopup="true">
              Policies ▾
            </button>
            <div className="dropdown-content">
              {SITE_CONFIG.apps.map((app) => (
                <Link key={app.slug} href={`/${app.slug}/`}>
                  {app.icon} {app.name}
                </Link>
              ))}
            </div>
          </div>
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="nav-btn">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
