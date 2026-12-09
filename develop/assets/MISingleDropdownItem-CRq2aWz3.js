import{j as e}from"./iframe-BREf07pz.js";import{u as r,M as a,T as c,P as d,b as p,S as i}from"./blocks-BxS3dxAd.js";import{O as m}from"./Overview-BNiVr2xD.js";import{S as t,a as o}from"./SubSection-jSKqRgNP.js";import{M as h,D as x,P as j,C as u,a as g,S as f,b as z,c as v}from"./MISingleDropdownItem.stories-y3pR8-49.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DYptoobN.js";import"./index-DxJoronK.js";import"./Box-BdEqbWf3.js";import"./Typography-ByVHoKa1.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./styled-BJT9i4lO.js";import"./MIChip-DbfSHHR-.js";import"./useTheme-BODp77i7.js";import"./CloseRounded-DSHObzRp.js";import"./createSvgIcon-BGQPvW-e.js";import"./SvgIcon-KTN8Im1E.js";import"./Chip-CRTXj5-U.js";import"./useForkRef-B_dpxx_m.js";import"./ButtonBase-DQS_DJDX.js";import"./TransitionGroupContext-BW8753zm.js";import"./MISingleDropdownItem-uQu9HzOu.js";import"./optionStyles-B1X_jexe.js";import"./MenuItem-C37uzYtl.js";import"./ListContext-DUjb4k6d.js";import"./listItemIconClasses-D_5fUxEb.js";import"./listItemTextClasses-By3jVbbt.js";import"./dividerClasses-fpm-JacN.js";import"./LocationOn-2WhHXuiv.js";import"./visuallyHidden-Dan1xhjv.js";import"./AccountBalance-Ckv3zmp4.js";function s(l){const n={code:"code",p:"p",pre:"pre",...r(),...l.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:h}),`
`,e.jsx(c,{}),`
`,e.jsx(m,{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"MISingleDropdownItem"}),` compone una riga con contenuto opzionale a sinistra,
contenuto centrale e contenuto opzionale a destra. La selezione e gli slot sono gestiti dal
componente chiamante. In genere questo componente sarà utilizzato per rappresentare opzioni
all'interno di un menu come un autocomplete o una select.`]})}),`
`,e.jsx(t,{title:"Riferimenti",description:"Il frame Figma di riferimento mostra configurazioni e stati del componente.",children:e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsxs(n.p,{children:["🎨 :"," "]}),e.jsx("a",{href:"https://www.figma.com/design/pvhsJpPGQbEwNLiyP7BOIw/MUI-Italia-Next---Design-System?node-id=610-33732&m=dev",children:e.jsx(n.p,{children:"Design Figma"})})]}),e.jsxs("li",{children:[e.jsxs(n.p,{children:["💻 :"," "]}),e.jsx("a",{href:"https://github.com/pagopa/mui-italia/blob/develop/src/components/MISingleDropdownItem/MISingleDropdownItem.tsx",children:e.jsx(n.p,{children:"Codice sorgente"})})]})]})}),`
`,e.jsxs(t,{title:"Playground",description:"Modifica i contenuti e gli stati supportati dal componente.",children:[e.jsx(d,{}),e.jsx(p,{})]}),`
`,e.jsxs(t,{title:"Composizioni",description:"Le stories mostrano composizioni ottenute usando gli slot pubblici, senza aggiungere varianti al componente.",children:[e.jsxs(o,{title:"Default",children:[e.jsx(n.p,{children:"Icona contestuale, contenuto centrale con descrizione e chip di stato."}),e.jsx(i,{of:x})]}),e.jsxs(o,{title:"Product",children:[e.jsx(n.p,{children:"Avatar rappresentato da un riquadro con icona, contenuto descrittivo e chip."}),e.jsx(i,{of:j})]}),e.jsxs(o,{title:"Call to action",children:[e.jsx(n.p,{children:`Mostra testo enfatizzato e icona nello slot destro. È una composizione visuale: non aggiunge
un comportamento CTA al componente.`}),e.jsx(i,{of:u})]}),e.jsxs(o,{title:"Contenuto minimale",children:[e.jsx(n.p,{children:"Mostra il contenuto centrale senza slot laterali o descrizione."}),e.jsx(i,{of:g})]})]}),`
`,e.jsxs(t,{title:"Stati",description:"Queste configurazioni sono supportate dall'API corrente.",children:[e.jsxs(o,{title:"Selezionato",children:[e.jsxs(n.p,{children:["La prop ",e.jsx("code",{children:"selected"}),` applica lo stato selezionato e mostra un'icona decorativa a
forma di checkbox spuntato (non un controllo: dentro un'opzione non ci sono campi
interattivi). Nel frame Figma il riquadro è disponibile anche nello stato non selezionato:
il componente non lo disegna, e chi lo vuole lo aggiunge con `,e.jsx("code",{children:"rightSlot"}),` come icona
decorativa (`,e.jsx("code",{children:"aria-hidden"}),"), mai con una checkbox vera."]}),e.jsx(i,{of:f})]}),e.jsxs(o,{title:"Secondo livello",children:[e.jsxs(n.p,{children:["L’indentazione è ottenuta tramite ",e.jsx("code",{children:"sx"}),`; il componente non espone una prop
`,e.jsx("code",{children:"level"}),"."]}),e.jsx(i,{of:z})]}),e.jsxs(o,{title:"Disabilitato",children:[e.jsxs(n.p,{children:["Stato supportato dalla prop ",e.jsx("code",{children:"disabled"}),", non mostrato nel frame Figma fornito."]}),e.jsx(i,{of:v})]})]}),`
`,e.jsx(t,{title:"Note per gli sviluppatori",description:"Le props pubbliche definiscono gli slot e gli stati disponibili.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"Migrazione dalle 2.9.0-RC:"}),` l’elemento non ha più una larghezza fissa di
272px. Dentro MISelect è largo quanto il menu, che è largo almeno quanto il campo; usato da
solo, prende la larghezza del suo contenitore. Per una larghezza precisa, imposta quella del
contenitore.`]})}),e.jsxs("li",{children:[e.jsx(n.p,{children:"Si importa dalla radice del pacchetto:"}),e.jsx("code",{children:e.jsxs(n.p,{children:["import ","{"," MISingleDropdownItem ","}"," from '@pagopa/mui-italia';"]})})]}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("code",{children:"value"})," è obbligatorio e associa l’elemento all’opzione di ",e.jsx("code",{children:"MISelect"}),"."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("code",{children:"centralSlot"})," è obbligatorio."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("code",{children:"leftSlot"})," e ",e.jsx("code",{children:"rightSlot"})," sono opzionali."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Gli slot sono elementi ",e.jsx("code",{children:"span"}),`: accettano solo contenuto inline (testo,
`,e.jsx("code",{children:"span"}),", icone, chip con ",e.jsx("code",{children:'component="span"'}),"), non ",e.jsx("code",{children:"div"}),`,
paragrafi o titoli.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("code",{children:"selected"})," controlla la resa selezionata e l'icona decorativa."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("code",{children:"disabled"})," disabilita l’elemento."]})}),e.jsx("li",{children:e.jsx(n.p,{children:`Le label e le descrizioni sono contenuti forniti dal consumatore tramite gli slot, quindi
possono essere localizzati dall’applicazione.`})})]})}),`
`,e.jsx(t,{title:"Note per i designer",description:"Il frame Figma contiene varianti che non corrispondono tutte a props esposte dal componente.",children:e.jsxs(n.p,{children:[`Le composizioni Default, Product e CTA sono rappresentate tramite contenuti degli slot. Il
componente non espone le varianti Figma `,e.jsx("code",{children:"type"}),", ",e.jsx("code",{children:"multiselcet"}),`,
`,e.jsx("code",{children:"checked"})," e ",e.jsx("code",{children:"level"}),`. La story di secondo livello mostra solo l’indentazione
ottenibile tramite `,e.jsx("code",{children:"sx"}),"."]})}),`
`,e.jsxs(t,{title:"Accessibilità",description:"Il ruolo e gli attributi di selezione dipendono dal contenitore in cui viene usato il componente.",children:[e.jsx(o,{title:"Contenuti decorativi",children:e.jsxs(n.p,{children:[e.jsx("code",{children:"leftSlot"}),` e l'icona della selezione sono nascosti alle tecnologie assistive dal
componente. Non inserire nello slot sinistro informazioni essenziali che non siano
disponibili anche nel contenuto centrale.`]})}),e.jsx(o,{title:"Nessun controllo dentro l'opzione",children:e.jsxs(n.p,{children:[`Non inserire checkbox, bottoni o link negli slot: un elemento interattivo dentro
`,e.jsx("code",{children:'role="option"'}),` non è raggiungibile in modo affidabile e axe lo segnala (
`,e.jsx("code",{children:"nested-interactive"}),`). Lo stato selezionato arriva allo screen reader da
`,e.jsx("code",{children:"aria-selected"}),`; le icone della selezione vanno nascoste con
`,e.jsx("code",{children:"aria-hidden"}),"."]})}),e.jsxs(o,{title:"Opzioni con più testi",children:[e.jsx(n.p,{children:`Lo screen reader legge l'opzione come un'unica frase. Quando ci sono più testi (nome, ente,
badge), separali con un punto letto solo dallo screen reader, così si sentono le pause:
«Direzione Mobilità. Comune di Milano. Da verificare».`}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { visuallyHidden } from '@mui/utils';

<MISingleDropdownItem
  value={option.value}
  centralSlot={
    <>
      <span>{option.name}</span>
      <Box component="span" sx={visuallyHidden}>
        .{' '}
      </Box>
      <span>{option.organization}</span>
    </>
  }
/>;
`})})]}),e.jsx(o,{title:"Uso in una listbox",children:e.jsxs(n.p,{children:["Il componente rende un ",e.jsx("code",{children:"MenuItem"}),`. In un contenitore listbox, il chiamante deve
assegnare il ruolo `,e.jsx("code",{children:"option"}),` e mantenere coerente l’attributo
`,e.jsx("code",{children:"aria-selected"})," con lo stato effettivo."]})})]})]})}function Z(l={}){const{wrapper:n}={...r(),...l.components};return n?e.jsx(n,{...l,children:e.jsx(s,{...l})}):s(l)}export{Z as default};
