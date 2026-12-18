import{j as e}from"./iframe-Bf4sUc16.js";import{u as s,M as l,T as p,P as c,b as d,S as r}from"./blocks-Bff9E9D1.js";import{O as m}from"./Overview-BgXKiURC.js";import{S as o,a as t}from"./SubSection-MXb7c0JJ.js";import{M as g,D as h,W as x,C as j,a as u}from"./MIPagination.stories-B440wKQ5.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DmuiKXgf.js";import"./index-BRMra3D3.js";import"./Box-BaZxhDSW.js";import"./Typography-DwZ4Pd5Q.js";import"./DefaultPropsProvider-BV3t2K6a.js";import"./styled-BoBES9fg.js";import"./MIPagination-CMclLFTF.js";import"./MIPaginationSelect-cNWEXig2.js";import"./MISelect-CK6o0KrN.js";import"./MIChip-DV1mynnN.js";import"./useTheme-CecFN-Yk.js";import"./CloseRounded-D0wPN9xG.js";import"./createSvgIcon-QrJ2GZPi.js";import"./SvgIcon-DFqVkfns.js";import"./Chip-D65vcr84.js";import"./useForkRef-CaYqQnbK.js";import"./ButtonBase-CNB47EbU.js";import"./TransitionGroupContext-Rl2pVCQx.js";import"./FormControl-CsfpSJCo.js";import"./useFormControl-_MEd10pS.js";import"./isMuiElement-BiWGvqnG.js";import"./FormHelperText-OdPKeHnK.js";import"./ReportRounded-Dvn1tOVp.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-5lwI20t5.js";import"./ListContext-8rFnGy7C.js";import"./listItemIconClasses-JSo2DF-d.js";import"./listItemTextClasses-C2Mq-x_S.js";import"./dividerClasses-BlwJ9Yv-.js";import"./Select-0aBWX6Ig.js";import"./FormLabel-CgxfN4so.js";import"./Menu-BUoL6eGR.js";import"./useSlotProps-5-sUZBkY.js";import"./resolveComponentProps-D84Y7hCg.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-8YKsJtD6.js";import"./Grow-DRsewDdT.js";import"./utils-SQDjWJPv.js";import"./getReactElementRef-DjPVIwGM.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-D9xwEWnJ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-I9iYHEGI.js";import"./Backdrop-B0SVIszx.js";import"./List-CEDZEv5s.js";import"./useControlled-qZXRIMAf.js";import"./Input-Dd_LK5ji.js";import"./KeyboardArrowDown-GKbOwzWz.js";import"./visuallyHidden-Dan1xhjv.js";import"./Stack-B8ql8dgs.js";import"./createStack-C9YfbZNN.js";import"./useThemeProps-Bo0AhRqs.js";import"./Pagination-DFTqRoBE.js";function a(n){const i={a:"a",code:"code",p:"p",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:g}),`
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
