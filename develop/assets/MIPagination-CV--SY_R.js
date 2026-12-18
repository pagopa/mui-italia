import{j as e}from"./iframe-Bs7VbT2X.js";import{u as s,M as l,T as p,P as c,b as d,S as r}from"./blocks-CN9HpJbi.js";import{O as m}from"./Overview-CnUXXa0-.js";import{S as o,a as t}from"./SubSection-Blm2GmkQ.js";import{M as g,D as h,W as x,C as j,a as u}from"./MIPagination.stories-D2B2hPMG.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D1VdqO0Q.js";import"./index-Dqy6KV6J.js";import"./Box-GweBIdzM.js";import"./Typography-DssH4QmB.js";import"./DefaultPropsProvider-BF9uH3u0.js";import"./styled-C8AOIT-r.js";import"./MIPagination-hp3_NjCe.js";import"./MIPaginationSelect-CAGwWIvN.js";import"./MISelect-B8C15zix.js";import"./MIChip-B3c315ri.js";import"./useTheme-B_oqDkg0.js";import"./CloseRounded-BHL2KDVM.js";import"./createSvgIcon-D_Rm6Mbc.js";import"./SvgIcon-D8RX8ySJ.js";import"./Chip-CPnnMBwX.js";import"./useForkRef-DHnlOtlO.js";import"./ButtonBase-DYGoF98o.js";import"./TransitionGroupContext-BjwZr_Ip.js";import"./FormControl-DFt8kxBx.js";import"./useFormControl-DsvVI0NP.js";import"./isMuiElement-KlI7hXpR.js";import"./FormHelperText-BmGiC0Oc.js";import"./ReportRounded-DJ-EkixE.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-CcXVUflc.js";import"./ListContext-CX69f0i8.js";import"./listItemIconClasses-K3eEuZRf.js";import"./listItemTextClasses-Cz6zqQRX.js";import"./dividerClasses-BobbTKUT.js";import"./Select-BsMYql2y.js";import"./FormLabel-C7FbnfdU.js";import"./Menu-HIgv3E7o.js";import"./useSlotProps-izgSBJYT.js";import"./resolveComponentProps-CCPI074o.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-CNUOoqIq.js";import"./Grow-Ckk_8I19.js";import"./utils-D49_jxe3.js";import"./getReactElementRef-Um6AsQNq.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-bProCluT.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-D0fJSF5e.js";import"./Backdrop-COYymR2X.js";import"./List-B7NNHwZg.js";import"./useControlled-CHHGq958.js";import"./Input-CJWXDp1m.js";import"./KeyboardArrowDown-BAEKQGju.js";import"./visuallyHidden-Dan1xhjv.js";import"./Stack-TDecUtze.js";import"./createStack-N_nT_S_n.js";import"./useThemeProps-iM5e6pj7.js";import"./Pagination-DAOcuwqo.js";function a(n){const i={a:"a",code:"code",p:"p",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:g}),`
`,e.jsx(p,{}),`
`,e.jsx(m,{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"MIPagination"}),` estende il componente Pagination di MUI con stile del Design System
e comportamento responsive: su mobile mantiene visibili solo la pagina selezionata e i pulsanti di
navigazione. Opzionalmente integra un selettore per il numero di righe per pagina.`]})}),`
`,e.jsx(o,{title:"Riferimenti",description:"Risorse utili per allineare implementazione e specifiche.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[`🎨
`,e.jsx(i.a,{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=127-1510&m=dev",rel:"nofollow",children:"Figma"})]})}),e.jsx("li",{children:"💻 Link sorgente GitHub: "})]})}),`
`,e.jsxs(o,{title:"Playground",description:"Usa i controlli per verificare configurazioni principali, navigazione e selettore righe per pagina.",children:[e.jsx(c,{}),e.jsx(d,{})]}),`
`,e.jsxs(o,{title:"Varianti e stati",description:"Stories statiche utili per review visuale e regressioni.",children:[e.jsxs(t,{title:"Default",children:[e.jsx(i.p,{children:"Configurazione base con navigazione pagine."}),e.jsx(r,{of:h})]}),e.jsxs(t,{title:"WithItemsPerPage",children:[e.jsx(i.p,{children:"Mostra il selettore righe per pagina con opzioni di default del componente."}),e.jsx(r,{of:x})]}),e.jsxs(t,{title:"CompactItemsPerPage",children:[e.jsx(i.p,{children:"Esempio con set di opzioni personalizzato per il selettore righe per pagina."}),e.jsx(r,{of:j})]}),e.jsxs(t,{title:"MobileBehavior",children:[e.jsx(i.p,{children:"Su mobile il componente visualizza pagina corrente e pulsanti precedente/successiva."}),e.jsx(r,{of:u})]})]}),`
`,e.jsx(o,{title:"Note per gli sviluppatori",description:"Indicazioni tecniche per integrazione e configurazione.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:["La prop ",e.jsx("code",{children:"itemsPerPageOptions"})," è opzionale e abilita il selettore righe per pagina."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["Se ",e.jsx("code",{children:"itemsPerPageOptions.limit"}),` non è presente nelle opzioni, il componente richiama
`,e.jsx("code",{children:"onLimitChange"})," con la prima opzione disponibile."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["Il componente può essere usato in modalità controllata tramite ",e.jsx("code",{children:"page"}),` e
`,e.jsx("code",{children:"onChange"}),"."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["La resa mobile dipende dal breakpoint ",e.jsx("code",{children:"sm"})," del tema attivo."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"Migrazione dalle 2.9.0-RC:"})," ",e.jsx("code",{children:"itemsPerPageOptions.locale"}),` non esiste
più: passa il testo tradotto con `,e.jsx("code",{children:"itemsPerPageOptions.label"}),` (senza, il testo è
«Rows per page»). `,e.jsx("code",{children:"aria-label"})," e ",e.jsx("code",{children:"aria-labelledby"}),` in
`,e.jsx("code",{children:"itemsPerPageOptions.inputProps"}),` vengono ignorati: il nome della select è sempre il
testo di `,e.jsx("code",{children:"label"}),". La select non ha più ",e.jsx("code",{children:'id="items-per-page-select"'}),`: per
i test usa `,e.jsx("code",{children:'data-testid="items-per-page-select"'}),"."]})})]})}),`
`,e.jsx(o,{title:"Note per i designer",description:"Informazioni utili per la revisione visiva.",children:e.jsxs("ul",{children:[e.jsx("li",{children:"Gli item pagina usano stati hover, selected e focusVisible con token del tema."}),e.jsx("li",{children:"Su mobile i numeri pagina non selezionati non vengono mostrati per ridurre ingombro."}),e.jsx("li",{children:e.jsx(i.p,{children:`La select "elementi per pagina" è compatta (circa 96px, come nel componente .RowsPerPage del
Figma). Quando lo spazio non basta, le pagine vanno sotto la select invece di stringersi.`})}),e.jsx("li",{children:e.jsxs(i.p,{children:["Il set viewport Chromatic proposto usa ",e.jsx("code",{children:"componentMaxWidth = 1280"}),` (euristica
full-width) per coprire anche il comportamento responsive.`]})})]})}),`
`,e.jsxs(o,{title:"Accessibilità",description:"Elementi verificabili dal codice e dai test del componente.",children:[e.jsx(t,{title:"Props rilevanti",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"itemsPerPageOptions.label"}),`: testo accanto alla select, che ne è anche il
nome accessibile. Il valore predefinito è in inglese, «Rows per page»: traducilo nel
prodotto. `,e.jsx("code",{children:"aria-label"})," e ",e.jsx("code",{children:"aria-labelledby"}),` in
`,e.jsx("code",{children:"itemsPerPageOptions.inputProps"})," vengono ignorati."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:["La pagina corrente è marcata con ",e.jsx("code",{children:'aria-current="true"'}),` (comportamento
verificato dai test).`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"aria-label"}),`: il nome della nav. Il valore predefinito di MUI è in inglese,
«pagination navigation»: traducilo, e con più paginazioni nella stessa pagina dai a ognuna
un nome diverso (per esempio «Paginazione delle notifiche»).`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"getItemAriaLabel"}),`: i nomi dei bottoni di pagina. Quelli predefiniti di MUI
sono in inglese («Go to next page», «page 1»): traducili con questa prop, che MIPagination
passa al componente Pagination di MUI. Alla pagina corrente basta il numero: lo screen
reader annuncia già `,e.jsx("code",{children:"aria-current"}),"."]})})]})}),e.jsx(t,{title:"Esempio accessibile",children:e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`const itemLabels: Partial<Record<string, string>> = {
  first: 'Vai alla prima pagina',
  last: 'Vai all’ultima pagina',
  next: 'Vai alla pagina successiva',
  previous: 'Vai alla pagina precedente',
};

<MIPagination
  aria-label="Paginazione delle notifiche"
  getItemAriaLabel={(type, page, selected) =>
    type === 'page'
      ? selected
        ? \`Pagina \${page}\`
        : \`Vai alla pagina \${page}\`
      : itemLabels[type] ?? ''
  }
  count={20}
  page={2}
  onChange={handlePageChange}
  itemsPerPageOptions={{
    limit: 10,
    onLimitChange: setLimit,
    label: 'Righe per pagina',
  }}
/>
`})})})]})]})}function Ce(n={}){const{wrapper:i}={...s(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(a,{...n})}):a(n)}export{Ce as default};
