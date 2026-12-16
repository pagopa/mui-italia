---
applyTo: '**/*.tsx,**/*.jsx'
---

# Regole per i componenti React

Queste regole valgono sia quando si **scrive o modifica** un componente sia quando lo si
**rivede**. In review segnala solo problemi concreti introdotti dalla modifica, con il
formato e le priorità di `.github/copilot-instructions.md`.

## 1. Direttiva `use client`

- Ogni file che definisce un componente React inizia con `'use client';`, prima degli
  import. Vale anche per i componenti in `src/illustrations`, `src/assets` e `src/icons`.
- Non serve in: file `.svg`, tipi, utility, test, story, `index.ts` e altri re-export.
- Non rimuoverla durante refactoring o spostamenti di file.

## 2. Rendering, stato e hook

- Nessun aggiornamento di stato o side effect durante il rendering.
- Nessuna mutazione di props o stato. Lo stato derivato non va duplicato e props e stato
  restano sincronizzati.
- Rendering condizionale coerente e `key` stabili nelle liste.
- Rules of Hooks rispettate. Dipendenze corrette, senza closure obsolete o loop.
- Cleanup di listener, timer, observer e subscription. Operazioni asincrone gestite.
- Memoizzazione (`useMemo`, `useCallback`, `memo`) solo con un problema concreto di
  prestazioni o di identità referenziale.

## 3. Eventi e comportamento nativo

- Eventi mouse, touch e tastiera coerenti tra loro. Rispetta il comportamento degli
  elementi HTML nativi.
- Lo stato `disabled` blocca anche gli handler.
- Nessuna doppia esecuzione. `preventDefault` e `stopPropagation` solo dove servono.
- Gli handler interni sono composti con quelli del consumatore, non li sostituiscono.

## 4. SSR e ambiente browser

- Accesso a `window`, `document`, `navigator` e storage sempre protetto.
- Markup deterministico tra server e client, senza rischio di hydration mismatch.
- Nessun side effect all'importazione né dipendenza dal layout del browser prima del mount.

## 5. Material UI

- Usa correttamente `ownerState`, slot e `slotProps`. Inoltra le props allo slot giusto.
- Supporta varianti, override del tema e la prop `component` quando prevista.
- Non basarti su selettori legati a dettagli interni fragili di MUI.

## 6. Nuovi componenti pubblici

### Naming ed export

- Prefisso `MI` per il componente e `MI<Nome>Props` per le props. Naming coerente tra file,
  componente, props, test, documentazione ed export. Non rinominare i componenti
  preesistenti non coinvolti dalla modifica.
- Esporta componente e tipo sia dall'`index.ts` locale sia da `components/index.ts`:

  ```ts
  export { default as MIExample } from './MIExample';
  export type { MIExampleProps } from './MIExample';
  ```

- I componenti intenzionalmente interni non entrano nell'entry point pubblico. Nessun
  import profondo reso necessario ai consumatori.

### Props

- Deriva le props dal componente MUI più adatto, preservandone tipi e comportamento. Non
  ridefinire props già tipizzate da MUI senza motivo.
- Escludi con `Omit` solo le props che aggirerebbero struttura, varianti, comportamento o
  stile controllati dal design system (per esempio `color`, `size`, `classes`,
  `className`, `style`). Le esclusioni sono intenzionali e non tolgono attributi HTML
  necessari.
- Le props custom hanno scopo chiaro e sono documentate con JSDoc. I tipi pubblici
  corrispondono a ciò che il componente gestisce davvero.

### Forwarding

- Inoltra all'elemento o slot corretto: `id`, `data-*`, `aria-*`, attributi e handler
  HTML compatibili, `ref` e `sx`. `sx` è disponibile salvo motivo concreto e documentato.
- Le rest props non vanno perse nella destrutturazione, le props interne non finiscono
  nel DOM e l'ordine degli spread non sovrascrive stati controllati.

### `children`

- Se il contenuto è la struttura naturale del componente, preferisci `children` a props
  come `content`, `header`, `footer` o `items`. Usa una prop dedicata per configurazione,
  valori semantici o dati da elaborare.
- Se accetti solo figli specifici, esprimilo nel tipo (pattern di `MIWizard` e
  `MIBreadcrumbs`). Il tipo corrisponde al comportamento runtime: non più largo
  (`ReactNode` generico) né più stretto di ciò che il componente supporta.

## 7. Internazionalizzazione

La libreria è usata in applicazioni multilingua: ogni testo rivolto all'utente è
configurabile dall'esterno. La traduzione spetta all'applicazione, quindi nessuna
dipendenza da una libreria i18n.

**Testi user-facing:** label, titoli, descrizioni, placeholder, messaggi di errore,
validazione, conferma e stato, testi di pulsanti e link, testo alternativo informativo,
`aria-label` e altre stringhe accessibili, stati vuoti o di caricamento, testo generato
da stato o dati. Non lo sono: identificatori tecnici, nomi di evento, chiavi interne,
valori di enum, attributi di test, messaggi solo per sviluppatori.

**Come:**

- Niente stringhe fisse in nessuna lingua. Esponi props dedicate, oggetti di label
  tipizzati, `children`, slot o callback che ricevono stato o dati e restituiscono il
  contenuto. Scegli la soluzione più semplice e coerente con il componente.
- I default sono ammessi, ma sovrascrivibili. Questo vale anche per i testi condizionali e
  dinamici e per le label accessibili quando non coincidono con il testo visibile (anche
  se compaiono solo nello stato secondario o solo per le tecnologie assistive).
- Il componente non impone ordine delle parole o grammatica di una lingua. Plurali,
  quantità e valori dinamici sono formattati dal consumatore. Non concatenare frammenti:
  preferisci una callback o una label completa.

  ```tsx
  // da evitare
  <Typography>{count} elementi selezionati</Typography>
  // preferibile
  <Typography>{selectedItemsLabel(count)}</Typography>
  ```

- Le props dei contenuti sono tipizzate, esportate, inoltrate allo slot corretto, con nomi
  che ne chiariscono l'uso, documentate in story e MDX e non sovrascritte da valori
  hard-coded.