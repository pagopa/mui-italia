# Review del risultato

Leggi questo file in §7 di `SKILL.md`, a verifica (`yarn lint`, `yarn test`, `yarn build`)
superata.

## Chi fa la review

Se l'ambiente permette di avviare un revisore indipendente (un subagente o una
sessione separata), affidagli la review: parte senza il contesto delle tue scelte e vede
meglio i difetti. Altrimenti falla tu, in modo critico, come se non avessi scritto il
codice. Dagli: percorso del componente, titolo della story, design (screenshot Figma o allegati, se ci sono)
e queste istruzioni.

## 1. Render del componente

Fai uno screenshot di ogni story del componente (ogni stato) con un browser headless:

1. Avvia Storybook (`yarn storybook`, oppure `yarn build-storybook` e servi la cartella).
2. Apri `http://localhost:6006/iframe.html?id=<id-story>&viewMode=story`. L'id deriva
   dal titolo della story e dall'export, in minuscolo con trattini
   (es. `components-miaccordion--default`).
3. Cattura gli screenshot a più larghezze: 375, 768 e 1280 px.
4. Cattura anche gli stati interattivi: hover, focus da tastiera, disabled, error,
   loading, se esistono.

Usa gli strumenti disponibili (Playwright o equivalente). Se non riesci a ottenere un
render, dillo all'utente e chiedi degli screenshot: non dichiarare la review superata.

## 2. Review visuale (solo se c'è un design)

Confronta ogni screenshot con il frame corrispondente, come un designer:

| Aspetto | Cosa controllare |
|---|---|
| Layout | struttura, allineamenti, gerarchia, ordine degli elementi |
| Spazi | padding, margini e gap rispetto al design (tramite token) |
| Tipografia | famiglia, peso, dimensione, interlinea, troncamenti |
| Colori | colore di testo, sfondo, bordo e stato, coerenti con i token |
| Forma | raggi, bordi, ombre, icone (dimensione, posizione) |
| Stati | ogni stato del design esiste e ha l'aspetto previsto |
| Responsive | comportamento ai breakpoint mostrati nel design |
| Contenuto | testo lungo, assente o su più righe non rompe il layout |

Le specifiche Dev Mode e i token valgono più dell'occhio: se li hai, confronta i valori,
non solo l'immagine. Distingui:
- **Bloccante:** layout diverso, stato mancante, colore o forma non coerenti, elemento
  spostato o mancante, testo che esce dal contenitore.
- **Non bloccante:** scarti di pochi pixel o differenze dovute ai token del tema già
  segnalate come discrepanza. Annotali, non iterare per questi.

Senza design: verifica solo che ogni stato renda, senza overflow, sovrapposizioni o
elementi tagliati, a tutte le larghezze.

## 3. Accessibilità (sempre)

Applica `.github/instructions/accessibility.instructions.md`. In pratica:

- **Controllo automatico:** il pannello a11y di Storybook (`@storybook/addon-a11y` è
  installato) o `axe-core` sul render. Nessuna violazione.
- **Nome e ruolo:** ogni elemento interattivo ha ruolo, nome accessibile e stato
  (`aria-expanded`, `aria-disabled`, ecc.) corretti. I nomi vengono dalle props
  configurabili, non da stringhe fisse.
- **Tastiera:** tutto è raggiungibile e azionabile con Tab, Invio, Spazio e frecce
  dove previsto. Nessuna trappola di focus, ordine logico.
- **Focus visibile:** il focus da tastiera si vede in ogni stato.
- **Contrasto:** testo e componenti rispettano i rapporti WCAG AA con i token usati.
- **Semantica:** elementi HTML corretti, titoli e liste coerenti.
- **Movimento e annunci:** rispetto di `prefers-reduced-motion`, nessuna live region
  non voluta.

Il controllo automatico non copre tutto: tastiera, ordine del focus e nomi
significativi vanno verificati a mano, con un test o con una prova reale.

## Esito

Riporta una tabella breve:

    | Controllo | Esito | Problema | Azione |
    |---|---|---|---|

La review è **superata** quando non restano problemi bloccanti né violazioni di
accessibilità. I problemi non bloccanti si elencano nelle note finali.

## Cicli di correzione

Conta ogni correzione seguita da una nuova review come un ciclo. Dopo il secondo ciclo
con esito ancora negativo, fermati e chiedi all'utente se proseguire o fermarsi, con:

- i problemi residui;
- cosa hai provato a ogni ciclo;
- se pensi che il problema sia nel codice, nel design o nei requisiti.
