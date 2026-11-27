import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPolicyDoc, getAllAppSlugs } from '@/lib/markdown';
import { SITE_CONFIG } from '@/lib/config';
import PolicyHeader from '@/components/PolicyHeader';

interface PageProps {
  params: Promise<{
    app: string;
  }>;
}

export async function generateStaticParams() {
  const appSlugs = getAllAppSlugs();
  return appSlugs.map((slug) => ({
    app: slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { app } = await params;
  const doc = await getPolicyDoc(app, 'index');
  if (!doc) {
    return {
      title: 'Policy Not Found',
    };
  }

  return {
    title: doc.meta.title,
    description: doc.meta.description || `Privacy Policy for ${doc.meta.app_name || app}`,
  };
}

export default async function AppPolicyPage({ params }: PageProps) {
  const { app } = await params;
  const doc = await getPolicyDoc(app, 'index');

  if (!doc) {
    notFound();
  }

  return (
    <div className="site-container policy-container">
      <article className="policy-card">
        <PolicyHeader meta={doc.meta} appSlug={app} activeDoc="privacy" />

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
