export interface AppInfo {
  slug: string;
  name: string;
  icon: string;
  iconUrl?: string;
  privacyUrl?: string;
  packageName: string;
  description: string;
  effectiveDate: string;
}

export interface SiteConfig {
  developerName: string;
  contactEmail: string;
  githubUsername: string;
  jurisdiction: string;
  title: string;
  description: string;
  apps: AppInfo[];
}

export const SITE_CONFIG: SiteConfig = {
  developerName: 'Synthex Apps',
  contactEmail: 'yogeshtandan.dev@gmail.com',
  githubUsername: 'yogeshtandan',
  jurisdiction: 'India',
  title: 'Synthex Apps Legal & Privacy Center',
  description:
    'Official privacy policies, terms of service, and user data deletion guides for mobile applications developed by Synthex Apps.',
  apps: [
    {
      slug: 'outlexa',
      name: 'Outlexa',
      icon: '💰',
      iconUrl: '/images/outlexa-icon.jpg',
      privacyUrl: '/outlexa/privacy-policy/',
      packageName: 'com.outlexa.app',
      description:
        'Offline-first personal expense tracker, voice logging with on-device Whisper AI, OCR receipt scanner, and automated bank SMS debit detection.',
      effectiveDate: 'November 26, 2026',
    },
    {
      slug: 'game-of-cards',
      name: 'Game of Cards',
      icon: '🃏',
      packageName: 'com.synthexapps.gameofcards',
      description:
        'Interactive multiplayer & single-player classic card gaming suite designed with smooth animations and local/online friendly gameplay.',
      effectiveDate: 'November 28, 2026',
    },
    {
      slug: 'dare-together',
      name: 'Dare Together',
      icon: '🔥',
      packageName: 'com.synthexapps.daretogether',
      description:
        'Social party and couple truth-or-dare challenge application with curated categories and offline group mode.',
      effectiveDate: 'November 28, 2026',
    },
  ],
};
