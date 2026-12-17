// Configurazione del sito. I contenuti sono in docs/ (italiano) e in
// i18n/en/docusaurus-plugin-content-docs/current/ (inglese).

const BASE = process.env.PB_BASE || '/';
const URL = process.env.PB_URL || 'https://example.com';

const config = {
  title: 'Thematic Day Playbook',
  tagline: 'Polimi Innovators',
  future: {v4: {removeLegacyPostBuildHeadAttribute: true, useCssCascadeLayers: false}},
  url: URL,
  baseUrl: BASE,
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    localeConfigs: {
      it: {label: 'Italiano', htmlLang: 'it-IT'},
      en: {label: 'English', htmlLang: 'en-GB'},
    },
  },
  // Il sito non deve essere indicizzato: il meta robots è ripetuto qui e in themeConfig.metadata.
  headTags: [
    {tagName: 'meta', attributes: {name: 'googlebot', content: 'noindex, nofollow, noarchive'}},
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
          breadcrumbs: true,
        },
        blog: false,
        sitemap: false,
        theme: {customCss: './src/css/custom.css'},
      },
    ],
  ],
  themeConfig: {
    metadata: [{name: 'robots', content: 'noindex, nofollow, noarchive'}],
    colorMode: {respectPrefersColorScheme: true},
    announcementBar: {
      id: 'td-playbook-draft',
      content: 'Bozza · Il playbook è in revisione',
      backgroundColor: '#fff1c2',
      textColor: '#422b00',
      isCloseable: false,
    },
    docs: {sidebar: {hideable: true}},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
    navbar: {
      title: 'Thematic Day Playbook',
      hideOnScroll: false,
      items: [
        {to: '/regole', label: 'Regole', position: 'left'},
        {to: '/timeline', label: 'Timeline', position: 'left'},
        {to: '/referenti', label: 'Ruoli', position: 'left'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      copyright: 'Polimi Innovators · Thematic Day Playbook · Guida operativa a uso interno',
    },
  },
};

export default config;
