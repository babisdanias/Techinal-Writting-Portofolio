const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Case study — Linux kernel',
      items: ['case-study-linux-camera/linux-camera-case-study'],
    },
    {
      type: 'category',
      label: 'Open source — Fedora Docs',
      items: ['open-source-fedora/fedora-copr-rewrite'],
    },
    {
      type: 'category',
      label: 'DITA sample — Fedora Copr',
      items: ['dita-fedora-copr/dita-copr-sample'],
    },
    {
      type: 'category',
      label: 'Getting started guide',
      items: ['getting-started-open-library/open-library-guide'],
    },
    {
      type: 'category',
      label: 'Tutorial — Europeana API',
      items: [
        'tutorial-europeana/europeana-tutorial',
        'tutorial-europeana/tutorial-reference',
      ],
    },
    {
      type: 'category',
      label: 'Concept doc',
      items: ['concept-rights-licensing/rights-licensing'],
    },
  ],
};

module.exports = sidebars;