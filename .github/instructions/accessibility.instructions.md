---
applyTo: '**/*.tsx,**/*.jsx,**/*.mdx'
---

# Regole di accessibilità

L'accessibilità è un requisito funzionale, non un miglioramento opzionale. Le regole
valgono quando si **scrive o modifica** un componente e quando lo si **rivede**.
In review segnala solo problemi concreti introdotti dalla modifica, con il formato
descritto nell'ultima sezione.

## 1. Semantica HTML

- Usa l'elemento HTML semanticamente corretto, preferendo gli elementi nativi ai ruoli
  ARIA equivalenti. Non aggiungere ARIA dove l'HTML nativo risolve già il problema.
- Link per navigare, pulsanti per azioni. Nessun elemento interattivo annidato in un altro.
- Gerarchia delle intestazioni corretta e markup valido.
- Con la prop `component`, la semantica dell'elemento risultante resta corretta.

## 2. Tastiera e focus

- Ogni controllo è raggiungibile e azionabile da tastiera, con i tasti previsti dal
  pattern del componente. Mouse e tastiera sono equivalenti.
- Ordine del focus logico e focus sempre visibile. Nessun `tabIndex` positivo e nessuna
  focus trap involontaria.
- Dialog, menu, modali e contenuti dinamici gestiscono il focus. Alla chiusura di un
  overlay il focus torna all'elemento che lo ha aperto.

## 3. Nome, ruolo e stato

- Pulsanti, link, campi e controlli con sola icona hanno un nome accessibile.
- Label, input, messaggi di errore e descrizioni sono associati
  (`aria-labelledby`, `aria-describedby`, `aria-label` usati correttamente).
- Gli stati (`expanded`, `selected`, `checked`, `pressed`, `invalid`, `disabled`) sono
  esposti e aggiornati in base allo stato reale.
- Nessun attributo ARIA non valido, ridondante o in conflitto con la semantica nativa.
- Le label e i messaggi accessibili sono **configurabili dall'esterno**, anche quando
  non sono visibili. Una label accessibile fissa nel componente è anche un problema di
  internazionalizzazione (vedi `react.instructions.md` §7): il consumatore deve poterla
  tradurre e il componente non deve sovrascriverla.

## 4. Contenuti dinamici e screen reader

- Errori e aggiornamenti dinamici sono annunciati, con live region usate con prudenza.
  I messaggi annunciati sono configurabili.
- I contenuti nascosti lo sono anche per le tecnologie assistive.
- Immagini e icone informative hanno un testo alternativo appropriato. Le icone
  decorative sono escluse dall'accessibility tree.
- Le istruzioni non dipendono solo dalla percezione visiva.

## 5. Aspetto visivo

- Contrasto sufficiente (almeno WCAG AA) per testo e componenti.
- Focus distinguibile e stati interattivi riconoscibili.
- Nessuna informazione comunicata solo dal colore.
- Il contenuto resta leggibile con zoom e ridimensionamento del testo, senza parti
  essenziali tagliate ai breakpoint supportati.
- Target interattivi di dimensione ragionevole.
- Rispetta `prefers-reduced-motion` per le animazioni.

## 6. Come verificare

I controlli automatici non bastano. Per ogni componente nuovo o modificato:

- **Automatico:** il pannello a11y di Storybook (`@storybook/addon-a11y`) senza
  violazioni.
- **Manuale:** percorso completo da tastiera, nomi accessibili sensati, focus visibile in
  ogni stato, stati ARIA aggiornati.
- **Test:** ruoli, nomi e attributi ARIA verificati con Testing Library, comprese le
  label personalizzate.

La skill `new-component` include questa verifica come passo obbligatorio
(`references/review.md`).

## 7. Commenti di review

Collega ogni rilievo a un comportamento concreto:

- indica l'interazione coinvolta e gli utenti interessati;
- descrivi il risultato atteso;
- suggerisci, quando possibile, una soluzione basata sulla semantica nativa.

Non segnalare genericamente una violazione WCAG senza spiegare come si manifesta nella
modifica.