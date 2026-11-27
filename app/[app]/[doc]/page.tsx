import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPolicyDoc, getAllDocPaths } from '@/lib/markdown';
import PolicyDocument from '@/components/PolicyDocument';

interface PageProps {
  params: Promise<{
    app: string;
    doc: string;
  }>;
}

export async function generateStaticParams() {
  const paths = getAllDocPaths();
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

  return <PolicyDocument doc={doc} />;
}
