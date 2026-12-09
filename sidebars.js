// Ordine del menu laterale. Per aggiungere una pagina: crea il file in docs/
// (e la traduzione in i18n/en/...) e aggiungi qui il suo nome senza estensione.

const sidebars = {
  playbook: [
    'intro',
    {
      type: 'category',
      label: 'Per iniziare',
      collapsible: true,
      collapsed: false,
      items: ['formato', 'calendario', 'referenti', 'regole'],
    },
    {
      type: 'category',
      label: 'Pipeline',
      collapsible: true,
      collapsed: false,
      items: [
        'pipeline-a-startup',
        'pipeline-b-main-sponsor',
        'pipeline-c-speaker',
        'pipeline-d-iscrizioni',
        'pipeline-e-logistica',
        'pipeline-f-comunicazione',
        'pipeline-g-webapp',
      ],
    },
    {
      type: 'category',
      label: 'Strumenti',
      collapsible: true,
      collapsed: false,
      items: ['timeline', 'budget', 'errori', 'template'],
    },
  ],
};

export default sidebars;
