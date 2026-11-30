import{j as e}from"./iframe-VnlSrvq-.js";import{u as r,M as a,T as l,P as s,b as p}from"./blocks-B6vBOjVY.js";import{O as c}from"./Overview-GztWEcAO.js";import{S as n}from"./SubSection-ENwhzuQV.js";import{M as m}from"./MIPaginationSelect.stories-CiYOrvzh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CRGqJ3_K.js";import"./index-DGr2SMnO.js";import"./Box-CXDox41J.js";import"./Typography-BDT2ukpo.js";import"./DefaultPropsProvider-iAkn49De.js";import"./styled-Xbfdm94r.js";import"./MIPaginationSelect-BDdXQSmF.js";import"./MISelect-BQokhsJJ.js";import"./MIChip-D84Mg0Nq.js";import"./useTheme-D2po3ChE.js";import"./CloseRounded-CivCDRmJ.js";import"./createSvgIcon-DvTtrJOO.js";import"./SvgIcon-1WF6xLnN.js";import"./Chip-BvC01eQW.js";import"./useForkRef-CvZZpyha.js";import"./ButtonBase-BtgNYsMX.js";import"./TransitionGroupContext-EFK55Jy4.js";import"./FormControl-8vK2yiwW.js";import"./useFormControl-BqadPeTQ.js";import"./isMuiElement-CffOhf4c.js";import"./FormHelperText-BLjJB01t.js";import"./ReportRounded-BjymDKI-.js";import"./MenuItem-DjKqSeBE.js";import"./ListContext-B1oxVSX7.js";import"./listItemIconClasses-DbrKZ7_Q.js";import"./listItemTextClasses-Cc3n9dWx.js";import"./dividerClasses-D4n2gsOs.js";import"./Select-CeyAiqVO.js";import"./FormLabel-CJWr9dc5.js";import"./Menu-cpUXpqIy.js";import"./useSlotProps-CicujNDF.js";import"./resolveComponentProps-KkY68Bzj.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-CDWR4jNU.js";import"./Grow-CNasw1m8.js";import"./utils-ClcWNZ2x.js";import"./getReactElementRef-DkQ_LtjG.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Cyk5iz2Q.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-D-QLoOF7.js";import"./Backdrop-C4f4d5ZP.js";import"./List-Caxd1d7J.js";import"./useControlled-DGIi8UMB.js";import"./Input-CBe7jMXr.js";import"./KeyboardArrowDown-D8LuUMRB.js";import"./Stack-CPdYuuQX.js";import"./createStack-CacLbXav.js";import"./useThemeProps-XRnHN-er.js";function t(o){const i={code:"code",p:"p",pre:"pre",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:m}),`
`,e.jsx(l,{}),`
`,e.jsx(c,{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"MIPaginationSelect"}),` e un selettore singolo per il numero di righe per pagina che sarà esclusivamente utilizzato
all'interno del componente  `,e.jsx("code",{children:"MIPagination"}),`.
Compone MISelect e mostra la label accanto al campo, senza label flottante.`]})}),`
`,e.jsx(n,{title:"Riferimenti",description:"Risorse per il confronto con le specifiche.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx("a",{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=1504-9763&m=dev",children:e.jsx(i.p,{children:"Figma"})})}),e.jsxs("li",{children:["Link sorgente GitHub: ",e.jsx("a",{href:"https://raw.githubusercontent.com/pagopa/mui-italia/refs/heads/develop/src/components/MIPaginationSelect/MIPaginationSelect.tsx",children:"MIPaginationSelect.tsx"})]})]})}),`
`,e.jsxs(n,{title:"Playground",description:"Modifica lingua e label con i Controls e seleziona un valore.",children:[e.jsx(s,{}),e.jsx(p,{})]}),`
`,e.jsxs(n,{title:"Note per gli sviluppatori",description:"API e integrazione.",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:["Questo componente non è pensato per essere utilizzato al di fuori di ",e.jsx("code",{children:"MIPagination"}),". Per questo motivo non è esportato come parte dell'API pubblica."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["L API espone ",e.jsx("code",{children:"options"}),", ",e.jsx("code",{children:"value"})," e ",e.jsx("code",{children:"onChange"}),`,
selezionate dalle props di MISelect tramite Pick, oltre a `,e.jsx("code",{children:"label"})," e ",e.jsx("code",{children:"locale"}),` opzionali.
Senza una label personalizzata, il testo è «Elementi per pagina» per `,e.jsx("code",{children:'locale="it"'}),` (predefinito)
e «Rows perpage» per `,e.jsx("code",{children:'locale="en"'}),`. Entrambe le props sono configurabili tramite
`,e.jsx("code",{children:"itemsPerPageOptions"})," di ",e.jsx("code",{children:"MIPagination"}),`.
Usa value e onChange per controllare la selezione dall'applicazione.
Non sono presenti opzioni predefinite.`]})}),e.jsx("li",{children:e.jsx(i.p,{children:"Il componente non cambia automaticamente il numero di pagina e non modifica MIPagination."})})]}),e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`import { MIPagination } from '@pagopa/mui-italia';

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
`,e.jsx(n,{title:"Note per i designer",description:"Layout e confronto visuale.",children:e.jsxs("ul",{children:[e.jsx("li",{children:"La label viene mostrata a sinistra del selettore, come nel riferimento Figma."}),e.jsx("li",{children:e.jsxs(i.p,{children:["Lo spazio tra campo e label usa ",e.jsx("code",{children:"theme.spacing(1.5)"}),`. Il selettore mantiene il
raggio di MISelect e usa colori e tipografia del tema attivo.`]})})]})}),`
`,e.jsxs(n,{title:"Accessibilita",description:"Associazione della label e nome accessibile.",children:[e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[`Su desktop la label visibile è associata al combobox con un ID univoco.
Su mobile la label non è visibile, ma viene usata come nome accessibile.
È possibile impostare un nome diverso con `,e.jsx("code",{children:"itemsPerPageOptions.inputProps['aria-label']"}),"."]})}),e.jsx("li",{children:"Il menu conserva la gestione da tastiera del Select MUI-Italia."})]}),e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MIPaginationSelect
  label="Numero di righe per pagina"
  options={[{ value: 20, label: '20' }]}
  value={pageSize}
  onChange={(event) => setPageSize(Number(event.target.value))}
/>
`})})]})]})}function ge(o={}){const{wrapper:i}={...r(),...o.components};return i?e.jsx(i,{...o,children:e.jsx(t,{...o})}):t(o)}export{ge as default};
