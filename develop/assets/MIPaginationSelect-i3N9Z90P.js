import{j as e}from"./iframe-18mgCAb3.js";import{u as l,M as r,T as a,P as s,b as c}from"./blocks-wSMsZEuU.js";import{O as p}from"./Overview-Cvktlw8P.js";import{S as o}from"./SubSection-DGCtyQlL.js";import{M as d}from"./MIPaginationSelect.stories-DRicWNIy.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CIxvp5jk.js";import"./index-DD6bBjzj.js";import"./Box-CXDGizoH.js";import"./Typography-CJbBVUsV.js";import"./DefaultPropsProvider-itoBdKzZ.js";import"./styled-LkaxCA4K.js";import"./MIPaginationSelect-BzHSBeMO.js";import"./MISelect-Cc4r0rgt.js";import"./MIChip-B9iLAIVg.js";import"./useTheme-Daa5grhA.js";import"./CloseRounded-C_uBqR_E.js";import"./createSvgIcon-BQq2mmyI.js";import"./SvgIcon-cFZ8E77U.js";import"./Chip-BQ6qXx-n.js";import"./useForkRef-CR2utiFE.js";import"./ButtonBase-bJTeJ2M1.js";import"./TransitionGroupContext-8W-v9GuN.js";import"./FormControl-StK2XYhN.js";import"./useFormControl-BvhZQOgD.js";import"./isMuiElement-BpgfWwZ-.js";import"./FormHelperText-C9Ep_9wH.js";import"./ReportRounded-DnXn_sqg.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-DJE3U1qK.js";import"./ListContext-e-f2HM06.js";import"./listItemIconClasses-Ch_KsOin.js";import"./listItemTextClasses-CtzHWXml.js";import"./dividerClasses-wi51mmS3.js";import"./Select-CV9hYwVL.js";import"./FormLabel-BODwBOVR.js";import"./Menu-CN-I3SUU.js";import"./useSlotProps-B8n-jBvI.js";import"./resolveComponentProps--uUJnIYM.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-js-wHNnv.js";import"./Grow-BdTczqDc.js";import"./utils-D0rlmCnL.js";import"./getReactElementRef-C0GHrBW4.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-BK8DcxQG.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C244yIku.js";import"./Backdrop-DAwG6fmk.js";import"./List-DN6HL5lh.js";import"./useControlled-ykT-St1w.js";import"./Input-PaGXcqQK.js";import"./KeyboardArrowDown-IRlvoGei.js";import"./visuallyHidden-Dan1xhjv.js";function t(n){const i={code:"code",p:"p",pre:"pre",...l(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:d}),`
`,e.jsx(a,{}),`
`,e.jsx(p,{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"MIPaginationSelect"}),` e un selettore singolo per il numero di righe per pagina che
sarà esclusivamente utilizzato all'interno del componente `,e.jsx("code",{children:"MIPagination"}),`. Compone
MISelect e mostra la label accanto al campo, senza label flottante.`]})}),`
`,e.jsx(o,{title:"Riferimenti",description:"Risorse per il confronto con le specifiche.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx("a",{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=1504-9763&m=dev",children:e.jsx(i.p,{children:"Figma"})})}),e.jsxs("li",{children:[e.jsxs(i.p,{children:["Link sorgente GitHub:"," "]}),e.jsx("a",{href:"https://raw.githubusercontent.com/pagopa/mui-italia/refs/heads/develop/src/components/MIPaginationSelect/MIPaginationSelect.tsx",children:e.jsx(i.p,{children:"MIPaginationSelect.tsx"})})]})]})}),`
`,e.jsxs(o,{title:"Playground",description:"Modifica lingua e label con i Controls e seleziona un valore.",children:[e.jsx(s,{}),e.jsx(c,{})]}),`
`,e.jsxs(o,{title:"Note per gli sviluppatori",description:"API e integrazione.",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:["Questo componente non è pensato per essere utilizzato al di fuori di ",e.jsx("code",{children:"MIPagination"}),". Per questo motivo non è esportato come parte dell'API pubblica."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["L'API espone ",e.jsx("code",{children:"options"}),", ",e.jsx("code",{children:"value"})," e ",e.jsx("code",{children:"onChange"}),`,
selezionate dalle props di MISelect tramite Pick, oltre a `,e.jsx("code",{children:"label"}),` opzionale.
Senza `,e.jsx("code",{children:"label"}),`, il testo è «Rows per page», in inglese come gli altri testi
predefiniti della libreria: un prodotto italiano lo traduce, per esempio «Righe per pagina».
`,e.jsx("code",{children:"label"})," si passa anche da ",e.jsx("code",{children:"itemsPerPageOptions"}),` di
`,e.jsx("code",{children:"MIPagination"}),`.
Usa value e onChange per controllare la selezione dall'applicazione.
Non sono presenti opzioni predefinite.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"Migrazione dalle 2.9.0-RC:"})," la prop ",e.jsx("code",{children:"locale"}),` è stata sostituita
da `,e.jsx("code",{children:"label"}),", il cui valore predefinito è in inglese («Rows per page»)."]})}),e.jsx("li",{children:e.jsx(i.p,{children:"Il componente non cambia automaticamente il numero di pagina e non modifica MIPagination."})}),e.jsx("li",{children:e.jsx(i.p,{children:"La select è compatta, larga circa 96px come nel componente .RowsPerPage del Figma."})})]}),e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`import { MIPagination } from '@pagopa/mui-italia';

<MIPagination
  count={pageCount}
  itemsPerPageOptions={{
    label: 'Righe per pagina',
    options: [10, 20],
    limit: pageSize,
    onLimitChange: setPageSize,
  }}
/>;
`})})]}),`
`,e.jsx(o,{title:"Note per i designer",description:"Layout e confronto visuale.",children:e.jsxs("ul",{children:[e.jsx("li",{children:"La label viene mostrata a sinistra del selettore, come nel riferimento Figma."}),e.jsx("li",{children:e.jsxs(i.p,{children:["Lo spazio tra campo e label usa ",e.jsx("code",{children:"theme.spacing(0.75)"}),` (6px). Il selettore mantiene
il raggio di MISelect e usa colori e tipografia del tema attivo.`]})})]})}),`
`,e.jsxs(o,{title:"Accessibilità",description:"Associazione della label e nome accessibile.",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:["Il nome della select è sempre il testo di ",e.jsx("code",{children:"label"}),`, collegato con
`,e.jsx("code",{children:"aria-labelledby"})," e un ID generato, unico anche con più paginazioni nella pagina."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["Sotto il breakpoint ",e.jsx("code",{children:"sm"}),` (640px) il testo è nascosto alla vista, come nel Figma, ma
resta nel DOM e resta il nome della select. È nascosto con il CSS, senza
`,e.jsx("code",{children:"useMediaQuery"}),": con il rendering lato server non cambia dopo l'idratazione."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["Per cambiare il nome cambia ",e.jsx("code",{children:"label"}),": ",e.jsx("code",{children:"aria-label"}),` e
`,e.jsx("code",{children:"aria-labelledby"})," in ",e.jsx("code",{children:"inputProps"}),` vengono ignorati, perché un nome
diverso dal testo visibile non rispetterebbe WCAG 2.5.3 (Label in Name).`]})}),e.jsx("li",{children:"Il menu conserva la gestione da tastiera del Select MUI-Italia."})]}),e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MIPaginationSelect
  label="Numero di righe per pagina"
  options={[{ value: 20, label: '20' }]}
  value={pageSize}
  onChange={(event) => setPageSize(Number(event.target.value))}
/>
`})})]})]})}function xe(n={}){const{wrapper:i}={...l(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(t,{...n})}):t(n)}export{xe as default};
