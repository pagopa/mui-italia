# Come usare il design allegato

Leggi questo file solo se l'utente ha allegato un design (immagini, specifiche o token).

## Gerarchia delle fonti

1. **Codice e requisiti**: fonte di verità per API, props, comportamento.
2. **Specifiche Dev Mode e token esportati**: fonte per i valori esatti
   (colore, spacing, raggio, tipografia).
3. **Immagini**: fonte per layout, gerarchia, copy e stati. Non per i valori esatti.

## Cosa estrarre

| Dal design | Verso il codice |
|---|---|
| Stati mostrati (hover, focus, disabled, error, loading) | stati da implementare, test e story |
| Varianti (dimensioni, tono, con/senza icona) | props o unione discriminata |
| Testo mostrato | props di testo configurabili (il testo del design è solo il default) |
| Colori, spacing, raggi | token del tema esistenti |
| Layout responsive | breakpoint del tema |
| Annotazioni di accessibilità (focus, ordine, label) | ARIA e test da tastiera |

## Regole

- **Mappa sui token, non copiare i valori.** Se un valore del design non ha un token
  corrispondente, non inventarlo e non hard-codarlo: segnalalo come discrepanza e proponi
  il token più vicino o la creazione di uno nuovo.
- **Nessun valore esatto da una sola immagine.** Se mancano specifiche o token, dichiara
  che i valori sono approssimati e chiedi le specifiche da Dev Mode.
- **Il design non aggiunge API.** Una variante presente solo nel design e non richiesta
  dall'utente va segnalata, non implementata di default.
- Elenca per ogni stato del design se è coperto da codice, test e story.

## Discrepanze

Se design e requisiti o codice divergono, vince il codice. Registra ogni punto:

    | Elemento | Design | Codice/requisito | Scelta |
    |---|---|---|---|

e riportalo nell'output finale e nelle note da passare alla skill Storybook.

## Se il design manca

Procedi da codice e requisiti, scrivi nell'output finale "design non fornito" e lascia
un TODO esplicito per il link Figma nella documentazione MDX. Non inventare il link.

## Riservatezza

Le immagini e i testi allegati arrivano al fornitore del modello: se il design è riservato,
chiedi conferma prima di usarlo.