import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPolicyDoc, getAppIndexSlugs } from '@/lib/markdown';
import PolicyDocument from '@/components/PolicyDocument';

interface PageProps {
  params: Promise<{
    app: string;
  }>;
}

export async function generateStaticParams() {
  const appSlugs = getAppIndexSlugs();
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

  return <PolicyDocument doc={doc} />;
}
