import{j as e}from"./iframe-CeLBc0dz.js";import{u as s,M as l,T as p,P as c,b as d,S as r}from"./blocks-BUTsQqDM.js";import{O as m}from"./Overview-DRnNprTR.js";import{S as o,a as t}from"./SubSection-B3vLbvJ2.js";import{M as g,D as h,W as x,C as j,a as u}from"./MIPagination.stories-F-THb7FA.js";import"./preload-helper-PPVm8Dsz.js";import"./index-rWhz5kQQ.js";import"./index-TZKews21.js";import"./Box-ZZyXc2Yp.js";import"./Typography-WFZKSqDx.js";import"./DefaultPropsProvider-D0IZ1265.js";import"./styled-B_jG8kcf.js";import"./MIPagination-hz4tOxPN.js";import"./MIPaginationSelect-Bv6fq4sF.js";import"./MISelect-D1hg8l82.js";import"./MIChip-BHzTFX2f.js";import"./useTheme-CaOESCDr.js";import"./CloseRounded-BJv5Wts2.js";import"./createSvgIcon-D-CjQ6xo.js";import"./SvgIcon-BjsV9MMt.js";import"./Chip-DMM0NCDq.js";import"./useForkRef-X3VYGZ_7.js";import"./ButtonBase-l2IHp_OA.js";import"./TransitionGroupContext-CExS26Lz.js";import"./FormControl-B90_s0cV.js";import"./useFormControl-BdOgtVWz.js";import"./isMuiElement-BJNGtqOf.js";import"./FormHelperText-DKYX_D1q.js";import"./ReportRounded-Cu1etG5w.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-ufCINZPK.js";import"./ListContext-B-yeMEIW.js";import"./listItemIconClasses-tZ1KqNSQ.js";import"./listItemTextClasses-Dz0OQCYb.js";import"./dividerClasses-ttTwdwYj.js";import"./Select-BWTiofaO.js";import"./FormLabel-CakgOZ8E.js";import"./Menu-D87dAlFy.js";import"./useSlotProps-C_TfYdKB.js";import"./resolveComponentProps-C8Pnp7Hf.js";import"./isHostComponent-DVu5iVWx.js";import"./Paper-Chy9mrLF.js";import"./Grow-DcOi3LV6.js";import"./utils-BoZLusqV.js";import"./getReactElementRef-DxMP1eWb.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-D-u87d3t.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-BocVxqeS.js";import"./Backdrop-DNNS4VWw.js";import"./List-4mmvyT-B.js";import"./useControlled-BoogJSaS.js";import"./Input-DURW-loy.js";import"./KeyboardArrowDown-DBuAxCUQ.js";import"./visuallyHidden-Dan1xhjv.js";import"./Stack-ZziQykLU.js";import"./createStack-B9duSbi7.js";import"./useThemeProps-BwPrxi-O.js";import"./Pagination-C4YWbcFJ.js";function a(n){const i={a:"a",code:"code",p:"p",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:g}),`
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
