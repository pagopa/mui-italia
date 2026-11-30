import{j as e}from"./iframe-DSElS9NY.js";import{u as r,M as a,T as l,P as s,b as p}from"./blocks-YWsik_kf.js";import{O as c}from"./Overview-DtMtR3Pj.js";import{S as n}from"./SubSection-B252r2u-.js";import{M as m}from"./MIPaginationSelect.stories-D-x-lxCS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D8Uh_PBc.js";import"./index-CoWK68lR.js";import"./Box-B_uymAM9.js";import"./Typography-BySAkSQa.js";import"./DefaultPropsProvider-sqfhFIlA.js";import"./styled-Bpemqx6S.js";import"./MIPaginationSelect-dzZ7YYO-.js";import"./MISelect-CgRqrscM.js";import"./MIChip-CGk9Zjpx.js";import"./useTheme-WukkgKg6.js";import"./CloseRounded-BNXeoFtg.js";import"./createSvgIcon-CbFymTwg.js";import"./SvgIcon-D8YM7K1I.js";import"./Chip-2Qv01Ux6.js";import"./useForkRef-B_HpscDV.js";import"./ButtonBase-SCHAK-eB.js";import"./TransitionGroupContext-CfQqSlPr.js";import"./FormControl-8ZnunKBw.js";import"./useFormControl-VYcGAvuG.js";import"./isMuiElement-C9Rumn9K.js";import"./FormHelperText-DX0P8rZv.js";import"./ReportRounded-C8aPxn7i.js";import"./MenuItem-CiKQJz6Y.js";import"./ListContext-uYBNYzbi.js";import"./listItemIconClasses-KwloIc3G.js";import"./listItemTextClasses-BNZ6x975.js";import"./dividerClasses-BsB8rwaW.js";import"./Select-COFuz82w.js";import"./FormLabel-BJtQFCL7.js";import"./Menu-C5CpxCVX.js";import"./useSlotProps-uHJ0uVEU.js";import"./resolveComponentProps-DnoqIGt1.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-g95FHDKD.js";import"./Grow-QdzEBQXd.js";import"./utils-D-bSLGZ8.js";import"./getReactElementRef-CJdxqIg5.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-CPy0DPK_.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C3Ai-bW2.js";import"./Backdrop-CX8ME0Md.js";import"./List-CCIy7oPc.js";import"./useControlled-Bb61Oo5M.js";import"./Input-gJZN76_m.js";import"./KeyboardArrowDown-zpTqbt07.js";import"./Stack-BcYMAwXT.js";import"./createStack-ByP207Sy.js";import"./useThemeProps-JsqAWxAr.js";function t(o){const i={code:"code",p:"p",pre:"pre",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:m}),`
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
