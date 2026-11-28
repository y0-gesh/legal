import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';
import { SITE_CONFIG } from './config';

const contentDirectory = path.join(process.cwd(), 'content');

export interface PolicyMetadata {
  title: string;
  app_name?: string;
  app_slug?: string;
  package_name?: string;
  doc_type?: string;
  effective_date?: string;
  description?: string;
}

export interface PolicyDoc {
  meta: PolicyMetadata;
  contentHtml: string;
  appSlug: string;
  docSlug: string;
}

// Shared boilerplate loaders
function getSharedBoilerplate(): { [key: string]: string } {
  const sharedDir = path.join(contentDirectory, 'shared');
  const boilerplate: { [key: string]: string } = {};

  if (fs.existsSync(sharedDir)) {
    const files = fs.readdirSync(sharedDir);
    for (const file of files) {
      if (file.endsWith('.md')) {
        const key = file.replace('.md', '');
        boilerplate[key] = fs.readFileSync(path.join(sharedDir, file), 'utf8');
      }
    }
  }

  return boilerplate;
}

// Pre-process markdown template strings & includes
function preprocessMarkdown(rawContent: string): string {
  let processed = rawContent;

  // Inline boilerplate tags first so their variables are also interpolated
  const shared = getSharedBoilerplate();
  processed = processed.replace(/{%\s*include\s+security_boilerplate\.html\s*%}/g, shared['security_boilerplate'] || '');
  processed = processed.replace(/{%\s*include\s+data_deletion_boilerplate\.html\s*%}/g, shared['data_deletion_boilerplate'] || '');
  processed = processed.replace(/{%\s*include\s+developer_info\.html\s*%}/g, shared['developer_info'] || '');

  // Replace variable placeholders across both main content and inlined boilerplate
  processed = processed.replace(/{{\s*site\.developer_name\s*}}/g, SITE_CONFIG.developerName);
  processed = processed.replace(/{{\s*site\.contact_email\s*}}/g, SITE_CONFIG.contactEmail);
  processed = processed.replace(/{{\s*site\.effective_jurisdiction\s*}}/g, SITE_CONFIG.jurisdiction);

  return processed;
}

export async function getPolicyDoc(appSlug: string, docSlug: string = 'index'): Promise<PolicyDoc | null> {
  const fileName = docSlug === '' || docSlug === 'index' ? 'index.md' : `${docSlug}.md`;
  const fullPath = path.join(contentDirectory, appSlug, fileName);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Use gray-matter to parse the metadata front-matter
  const { data, content } = matter(fileContents);

  // Preprocess variables and boilerplate tags in the body
  const preparedMarkdown = preprocessMarkdown(content);

  // Process markdown into HTML with GitHub Flavored Markdown (tables, autolinks, strikethrough)
  const processedContent = await remark()
    .use(remarkGfm)
    .use(html, { sanitize: false })
    .process(preparedMarkdown);

  const contentHtml = processedContent.toString();

  return {
    meta: data as PolicyMetadata,
    contentHtml,
    appSlug,
    docSlug,
  };
}

export function getAllAppSlugs(): string[] {
  if (!fs.existsSync(contentDirectory)) return [];
  const entries = fs.readdirSync(contentDirectory, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && entry.name !== 'shared')
    .map((entry) => entry.name);
}

export function getAppIndexSlugs(): string[] {
  return getAllAppSlugs().filter((slug) =>
    fs.existsSync(path.join(contentDirectory, slug, 'index.md'))
  );
}

export function getAllDocPaths(): { app: string; doc: string }[] {
  const appSlugs = getAllAppSlugs();
  const paths: { app: string; doc: string }[] = [];

  for (const app of appSlugs) {
    const appDir = path.join(contentDirectory, app);
    if (!fs.existsSync(appDir)) continue;

    const files = fs.readdirSync(appDir);
    for (const file of files) {
      if (file.endsWith('.md')) {
        const doc = file.replace('.md', '');
        paths.push({ app, doc });
      }
    }
  }

  return paths;
}
