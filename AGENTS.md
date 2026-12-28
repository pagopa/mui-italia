# AGENTS.md

Libreria React + TypeScript `@pagopa/mui-italia`: tema e componenti `MI*` costruiti su
Material UI 5. I consumatori sono applicazioni esterne, quindi **le API pubbliche non si
rompono senza motivo**.

## Comandi

Package manager: Yarn 3. Node >= 22 (vedi `.nvmrc`).

```bash
yarn install --immutable   # installazione
yarn test                  # Vitest (una sola esecuzione)
yarn lint                  # ESLint su .ts/.tsx
yarn build                 # build del pacchetto
yarn storybook             # Storybook su http://localhost:6006
yarn build-storybook       # build statica di Storybook
```

Prima di dichiarare un lavoro finito devono passare `yarn lint`, `yarn test` e `yarn build`.

## Struttura

```
src/components/MI<Nome>/   componente, index.ts, __test__/
src/stories/               story Storybook (MI<Nome>.stories.tsx)
src/docs/                  pagine MDX (MI<Nome>.mdx)
src/theme/                 tema (themeNext è usato dai componenti nuovi e nei test)
src/tokens/                design token
src/hooks/  src/utils/  src/types/   codice condiviso
src/index.ts               entry point pubblico
```

Alias TypeScript: `@components/*`, `@theme`, `@tokens`, `@hooks/*`, `@icons/*`,
`@assets/*`, `@illustrations/*`, `@lib-types/*`.

## Dove sono le regole

Leggile prima di modificare codice: non sono ripetute qui.

| Argomento | File |
|---|---|
| React, props, forwarding, export, `children`, i18n, `use client` | `.github/instructions/react.instructions.md` |
| TypeScript | `.github/instructions/typescript.instructions.md` |
| Accessibilità | `.github/instructions/accessibility.instructions.md` |
| Token e tema | `.github/instructions/design-system.instructions.md` |
| Test, mock, copertura, peso build, priorità di review | `.github/copilot-instructions.md` |

## Skill

In `.github/skills/`:

- `new-component`: crea un nuovo componente `MI*` completo (codice, test, export, story,
  MDX). Chiede se esiste un design, verifica il risultato con una review visuale e di
  accessibilità e non modifica componenti già esistenti senza permesso.
- `storybook-documentation`: crea o aggiorna story e MDX di un componente.

Per creare un componente nuovo usa `new-component`. Componente di riferimento per
struttura e convenzioni: `MIAccordion`.

## Git e PR

- Titolo della PR: `type(SCOPE-123): descrizione`, con type in `fix, feat, build, chore,
  docs, refactor, style, ci, perf, test`. Lo scope ha la forma `M20DS-129`.
- `CHANGELOG.md` è generato dal processo di release: non modificarlo a mano.
- La PR segue `.github/pull_request_template.md`.
- Commenti di review nelle PR in inglese. Prosa della documentazione in italiano.

## Cosa non fare

- Non aggiungere dipendenze senza chiedere.
- Non modificare file di componenti esistenti mentre ne crei uno nuovo senza chiedere
  prima il permesso.
- Non modificare soglie di coverage o limiti del peso build per far passare i controlli.
- Non rimuovere o rinominare export pubblici senza segnalarlo come breaking change.
- Non inventare link Figma o GitHub: lascia un TODO esplicito.