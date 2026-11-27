import { SITE_CONFIG } from '@/lib/config';
import { PolicyDoc } from '@/lib/markdown';

interface PolicyDocumentProps {
  doc: PolicyDoc;
}

export default function PolicyDocument({ doc }: PolicyDocumentProps) {
  const appConfig = SITE_CONFIG.apps.find((a) => a.slug === doc.appSlug);
  const appName = doc.meta.app_name || appConfig?.name || doc.appSlug;
  const effectiveDate = doc.meta.effective_date || appConfig?.effectiveDate;
  const docTitle = doc.meta.doc_type || doc.meta.title;
  const currentYear = new Date().getFullYear();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <div className="container">
      <header>
        <div className="brand">
          {appConfig?.iconUrl ? (
            <img
              src={`${basePath}${appConfig.iconUrl}`}
              alt={`${appName} Logo`}
              className="brand-logo"
              width={40}
              height={40}
            />
          ) : appConfig?.icon ? (
            <span className="brand-icon">{appConfig.icon}</span>
          ) : null}
          <span className="brand-name">{appName}</span>
        </div>
        <h1>{docTitle}</h1>
        {effectiveDate && <p className="last-updated">Last Updated: {effectiveDate}</p>}
      </header>

      <main
        className="markdown-body"
        dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
      />

      <footer>
        <p>
          &copy; {currentYear} {appConfig?.name || appName} ({SITE_CONFIG.developerName}). All rights reserved.
        </p>
      </footer>
    </div>
  );
}
