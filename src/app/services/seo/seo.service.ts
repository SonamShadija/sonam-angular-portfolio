import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CAREER_START, yearsOfExperience } from 'src/app/shared/experience';

export const SITE = {
  url: 'https://example.com/',
  name: 'Sonam Shadija',
  jobTitle: 'Senior CLM Functional Consultant',
  location: 'Pune, India',
  image: 'https://example.com/assets/images/og-image.jpg',
  photo: 'https://example.com/assets/images/me.webp',
  email: 'sonamshadija1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sonamshadija01',
};

/**
 * Single source of truth for page metadata. Because the site is prerendered at build time,
 * everything set here is baked into the static HTML that search engines and social-preview
 * crawlers (LinkedIn, WhatsApp, Slack, X, Facebook…) read without running JavaScript.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  init(): void {
    const years = yearsOfExperience();
    // SERP-friendly lengths: title ~55 chars (<= 60), description ~140 chars (<= 160).
    const title = `${SITE.name} | ${SITE.jobTitle}`;
    const description =
      `${SITE.name}, ${SITE.jobTitle}. ${years}+ years in Contract Lifecycle Management and Icertis implementation.`;
    const shareDescription =
      `${SITE.jobTitle} with ${years}+ years in Contract Lifecycle Management and Icertis implementation. ` +
      `See my experience, work and credentials, and get in touch.`;

    this.title.setTitle(title);
    this.setName('description', description);
    this.setName('author', SITE.name);
    this.setName('keywords', [
      'Sonam Shadija', 'Senior CLM Functional Consultant', 'Contract Lifecycle Management', 'CLM', 'Icertis',
      'Icertis CLM', 'Contract configuration', 'Legacy data migration', 'Workflow configuration', 'Business rules',
      'SAP Ariba', 'DocuSign', 'Adobe Sign', 'Salesforce Revenue Cloud', 'Portfolio',
    ].join(', '));
    this.setName('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // Open Graph (LinkedIn, Facebook, WhatsApp, Slack, Discord…)
    this.setProperty('og:type', 'profile');
    this.setProperty('og:site_name', SITE.name);
    this.setProperty('og:url', SITE.url);
    this.setProperty('og:title', title);
    this.setProperty('og:description', shareDescription);
    this.setProperty('og:image', SITE.image);
    this.setProperty('og:image:secure_url', SITE.image);
    this.setProperty('og:image:type', 'image/jpeg');
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:image:alt', title);
    this.setProperty('og:locale', 'en_US');
    this.setProperty('profile:first_name', 'Sonam');
    this.setProperty('profile:last_name', 'Shadija');

    // X / Twitter
    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', title);
    this.setName('twitter:description', shareDescription);
    this.setName('twitter:image', SITE.image);
    this.setName('twitter:image:alt', title);

    this.setCanonical(SITE.url);
    this.setJsonLd(years);
  }

  private setName(name: string, content: string) {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string) {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(url: string) {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** schema.org structured data: enables rich results / knowledge-panel signals in Google. */
  private setJsonLd(years: number) {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${SITE.url}#person`,
          name: SITE.name,
          givenName: 'Sonam',
          familyName: 'Shadija',
          url: SITE.url,
          image: SITE.photo,
          email: SITE.email,
          jobTitle: SITE.jobTitle,
          description: `${SITE.jobTitle} with ${years}+ years of experience (since ${CAREER_START.getFullYear()}) in Contract Lifecycle Management and Icertis implementation.`,
          address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
          knowsAbout: ['Contract Lifecycle Management', 'Icertis CLM', 'Icertis AI/ML', 'Contract configuration',
            'Legacy contract data migration', 'Workflow configuration', 'Business rules', 'Clause management',
            'SAP Ariba integration', 'DocuSign integration', 'Adobe Sign integration', 'Salesforce Revenue Cloud',
            'Production support', 'UAT and regression testing'],
          sameAs: [SITE.linkedin],
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE.url}#website`,
          url: SITE.url,
          name: `${SITE.name} | Portfolio`,
          inLanguage: ['en', 'es', 'ar'],
          publisher: { '@id': `${SITE.url}#person` },
        },
        {
          '@type': 'ProfilePage',
          '@id': `${SITE.url}#profilepage`,
          url: SITE.url,
          name: `${SITE.name} | ${SITE.jobTitle}`,
          isPartOf: { '@id': `${SITE.url}#website` },
          mainEntity: { '@id': `${SITE.url}#person` },
          dateModified: new Date().toISOString().split('T')[0],
        },
      ],
    };

    const id = 'structured-data';
    let script = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(graph);
  }
}
