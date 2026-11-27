import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPolicyDoc, getAllDocPaths } from '@/lib/markdown';
import { SITE_CONFIG } from '@/lib/config';
import PolicyHeader from '@/components/PolicyHeader';

interface PageProps {
  params: Promise<{
    app: string;
    doc: string;
  }>;
}

export async function generateStaticParams() {
  const paths = getAllDocPaths();
  // Filter out 'index' since that is handled by app/[app]/page.tsx
  return paths
    .filter((p) => p.doc !== 'index')
    .map((p) => ({
      app: p.app,
      doc: p.doc,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { app, doc: docSlug } = await params;
  const doc = await getPolicyDoc(app, docSlug);
  if (!doc) {
    return {
      title: 'Document Not Found',
    };
  }

  return {
    title: doc.meta.title,
    description: doc.meta.description || `${doc.meta.title} for ${doc.meta.app_name || app}`,
  };
}

export default async function AppSubDocPage({ params }: PageProps) {
  const { app, doc: docSlug } = await params;
  const doc = await getPolicyDoc(app, docSlug);

  if (!doc) {
    notFound();
  }

  const activeDoc = docSlug === 'terms' ? 'terms' : docSlug === 'data-deletion' ? 'data-deletion' : 'privacy';

  return (
    <div className="site-container policy-container">
      <article className="policy-card">
        <PolicyHeader meta={doc.meta} appSlug={app} activeDoc={activeDoc} />

        <div
          className="policy-body markdown-body"
          dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
        />

        <footer className="policy-footer-note">
          <hr />
          <div className="boilerplate-box developer-box">
            <h4>Developer Information & Contact</h4>
            <p>
              This application is developed and maintained by <strong>{SITE_CONFIG.developerName}</strong>.
            </p>
            <ul>
              <li>
                <strong>Developer / Publisher:</strong> {SITE_CONFIG.developerName}
              </li>
              <li>
                <strong>Support & Privacy Inquiries:</strong>{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>
              </li>
              <li>
                <strong>Response SLA:</strong> We typically respond to security or privacy inquiries within
                48 to 72 business hours.
              </li>
            </ul>
          </div>
        </footer>
      </article>
    </div>
  );
}
