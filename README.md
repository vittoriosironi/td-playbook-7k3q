# Thematic Day Playbook

Guida operativa per organizzare un Thematic Day con Polimi Innovators, pubblicata come sito [Docusaurus](https://docusaurus.io) in italiano e in inglese.

## Dove sono i contenuti

| Che cosa | Dove |
| --- | --- |
| Pagine in italiano | `docs/` |
| Pagine in inglese | `i18n/en/docusaurus-plugin-content-docs/current/` (stessi nomi di file) |
| Ordine del menu laterale | `sidebars.js` |
| Titoli delle sezioni del menu in inglese | `i18n/en/docusaurus-plugin-content-docs/current.json` |
| Barra in alto e footer in inglese | `i18n/en/docusaurus-theme-classic/` |
| Grafica (colori, font, tabelle) | `src/css/custom.css` |
| Impostazioni del sito | `docusaurus.config.js` |

## Modificare una pagina

1. Apri il file Markdown in `docs/` e modifica il testo.
2. Fai la stessa modifica nel file con lo stesso nome nella cartella inglese.
3. Fai commit su `main`: il sito si ripubblica da solo con GitHub Actions.

Per aggiungere una pagina, crea il file in entrambe le cartelle e aggiungi il suo nome (senza estensione) in `sidebars.js`.

## Provare in locale

```bash
npm install
npm start          # italiano
npm run start:en   # inglese
npm run build      # build completa, segnala i link rotti
```

## Regole editoriali

- Guida riutilizzabile: niente date, scadenze o riferimenti a una singola edizione nel testo delle procedure.
- L'esperienza delle edizioni passate va nei riquadri `:::note[Esempio dalla prima edizione]` o `:::tip[Lezione appresa]`.
- Uffici e ruoli al posto dei nominativi. Dove serve un nome, forma estesa e formale.
- Niente codici fondi, niente dati personali, nessuna sezione di fonti.
- Italiano e inglese allineati: stessa struttura, stessi riquadri.

## Indicizzazione

Il sito non deve comparire nei motori di ricerca. Ogni pagina ha il meta `robots` con `noindex` (impostato in `docusaurus.config.js`) e la pubblicazione si interrompe se una pagina ne è priva. Non rimuovere queste impostazioni.
