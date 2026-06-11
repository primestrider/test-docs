import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Payment API Docs',
  tagline: 'Dokumentasi integrasi API pembayaran',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.example.com',
  baseUrl: '/',

  organizationName: 'example',
  projectName: 'payment-api-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Payment API',
      logo: {
        alt: 'Payment API Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Dokumentasi',
        },
        {
          type: 'doc',
          docId: 'faq/faq',
          position: 'left',
          label: 'FAQ',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Dokumentasi',
          items: [
            {
              label: 'Overview',
              to: '/docs/overview',
            },
            {
              label: 'Getting Started',
              to: '/docs/getting-started/introduction',
            },
            {
              label: 'Authentication',
              to: '/docs/authentication/asymmetric-snap',
            },
          ],
        },
        {
          title: 'Produk',
          items: [
            {
              label: 'DANA Widget',
              to: '/docs/widget/binding',
            },
            {
              label: 'Disbursement',
              to: '/docs/disbursement/balance',
            },
            {
              label: 'Webhook',
              to: '/docs/webhook/webhook-overview',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Payment API Docs.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'php', 'java'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
