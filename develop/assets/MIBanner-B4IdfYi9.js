import{j as e}from"./iframe-B9GV8ueC.js";import{u as s,M as r,T as c,P as p,b as d,S as a}from"./blocks-DrcucYnl.js";import{O as u}from"./Overview-Bt24fmx1.js";import{S as n,a as t}from"./SubSection-BBsACoWM.js";import{M as m,V as h,C as x,a as j,b as g,L as b}from"./MIBanner.stories-CmFQTCRj.js";import"./preload-helper-PPVm8Dsz.js";import"./index-qxTQ1oBN.js";import"./index-CZYlNZUr.js";import"./Box-CX3BpjK6.js";import"./Typography-BdFP7rl3.js";import"./DefaultPropsProvider-CV7AAJe3.js";import"./styled-B2J4XNrx.js";import"./MIBanner-DB28DxGn.js";import"./Illustration-BwR0p_pv.js";import"./SvgIcon-CiL32ipZ.js";import"./EmojiObjectsOutlined-D-m-x1GG.js";import"./createSvgIcon-DXOCs4ci.js";import"./MIIconButton-CMgK404g.js";import"./IconButton-BGs9Njp_.js";import"./ButtonBase-CDePLYeR.js";import"./TransitionGroupContext-CVtmqAe7.js";import"./useForkRef-xH13rWgM.js";import"./MIChip-BVAP18u2.js";import"./useTheme-D586xyEM.js";import"./CloseRounded-nnelnQte.js";import"./Chip-Ds49Sk_H.js";import"./MIButton-BPFz0jqz.js";import"./MISpinner-CK294eei.js";import"./CircularProgress-BKQAEeqT.js";import"./Skeleton-hPlclaMD.js";import"./Button-B0TobHeC.js";import"./Close-TmVRUgVR.js";import"./Stack-bnYCieqi.js";import"./createStack-DE_ZHbnH.js";import"./useThemeProps-Hqw2uD7p.js";import"./Email-BFmxxiZf.js";import"./InfoOutlined-BDFr3NMr.js";function l(o){const i={code:"code",p:"p",pre:"pre",...s(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:m}),`
`,e.jsx(c,{}),`
`,e.jsx(u,{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"MIBanner"}),` mostra un messaggio in evidenza composto da un titolo, un testo
descrittivo opzionale e una call to action opzionale, che può essere un’azione (onClick) o un link
(href). Il banner può essere reso chiudibile tramite onClose. Sono disponibili tre varianti
(primary, secondary, tertiary) e due colori di sfondo (white, info); su schermi piccoli le
varianti primary e secondary passano a un layout verticale.`]})}),`
`,e.jsx(n,{title:"Riferimenti",description:"Risorse utili per allineare implementazione e specifiche.",children:e.jsxs("ul",{children:[e.jsx("li",{children:"🎨 Figma: "}),e.jsx("li",{children:"💻 Link sorgente GitHub: "})]})}),`
`,e.jsxs(n,{title:"Playground",description:"Usa i controlli per modificare variante, colore, testi, pulsante di chiusura e call to action, e verificare il risultato live.",children:[e.jsx(p,{}),e.jsx(d,{})]}),`
`,e.jsxs(n,{title:"Varianti",description:"Le varianti differiscono per layout, dimensioni del testo e contenuti accessori. Alcune props hanno effetto solo su una specifica variante.",children:[e.jsx(a,{of:h}),e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"primary"}),` (default): barra verticale blu sul lato sinistro, badge opzionale
(prop badge) e illustrazione sul lato destro. Se la prop illustration non è valorizzata viene
mostrata un’illustrazione predefinita. La CTA è un pulsante testuale.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"secondary"}),`: non mostra badge, illustrazione o icona. La CTA con onClick è un
pulsante contained, allineato in basso a destra su desktop.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"tertiary"}),`: versione compatta con un’icona accanto al titolo (predefinita o
personalizzata tramite icon), titolo e messaggio più piccoli e CTA testuale.`]})})]})]}),`
`,e.jsx(n,{title:"Colori",description:"La prop color definisce sfondo e bordo del banner: white usa lo sfondo paper del tema, info uno sfondo blu chiaro.",children:e.jsx(a,{of:x})}),`
`,e.jsxs(n,{title:"Call to action",description:"La prop cta accetta due configurazioni alternative: con onClick viene renderizzato un pulsante, con href un link. Nella variante secondary la CTA è un pulsante contained, sia con onClick sia con href; nelle altre varianti è testuale.",children:[e.jsx(a,{of:j}),e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"target"}),": per i link il valore predefinito è _self."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"rel"}),`: con target _blank, se non specificato, viene impostato a “noopener
noreferrer”. Un valore passato esplicitamente viene sempre rispettato.`]})})]})]}),`
`,e.jsx(n,{title:"Contenuti personalizzati",description:"L’illustrazione (prop illustration) è usata solo dalla variante primary, l’icona (prop icon) solo dalla variante tertiary. Nelle altre varianti queste props vengono ignorate.",children:e.jsx(a,{of:g})}),`
`,e.jsx(n,{title:"Layout responsive",description:"Il layout dipende dalla larghezza della finestra (breakpoint sm del tema), non da quella del contenitore. Per verificarlo usa i viewport di Storybook.",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"primary"}),`: sotto il breakpoint sm il titolo passa da 24px a 18px e
l’illustrazione da 80px a 56px.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"secondary"}),`: sotto il breakpoint sm il titolo passa a 18px e la CTA si sposta
sotto il messaggio, allineata a sinistra.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"tertiary"}),": mantiene il layout orizzontale a tutte le larghezze."]})})]})}),`
`,e.jsx(n,{title:"Testi lunghi",description:"Titolo, messaggio e badge vanno a capo anche con stringhe senza spazi, così il contenuto non esce dal banner con testi tradotti o con zoom.",children:e.jsx(a,{of:b})}),`
`,e.jsxs(n,{title:"Accessibilità",description:"Il banner integra già la struttura semantica e le relazioni tra etichette; l’accessibilità finale dipende dalla qualità dei testi passati dal consumer.",children:[e.jsx(t,{title:"Props rilevanti",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"title"}),`: è il nome accessibile del banner. Se nella pagina sono presenti più
banner, usa titoli distinti per renderli riconoscibili.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"closeAriaLabel"}),`: unica etichetta del pulsante di chiusura, che non ha testo
visibile. Il valore predefinito è “Close”, in inglese: valorizzalo sempre nella lingua
dell’interfaccia.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"cta.label"}),`: il nome accessibile della CTA è composto dal titolo del banner
seguito dalla label (ad esempio “Titolo del banner Vai all’iniziativa”), così anche una
label breve resta comprensibile fuori contesto.`]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"illustration"})," e ",e.jsx("strong",{children:"icon"}),`: l’illustrazione e l’icona predefinite
sono decorative e nascoste alle tecnologie assistive. Se passi contenuti personalizzati
decorativi, nascondili a tua volta (ad esempio alt="" per un’immagine).`]})})]})}),e.jsx(t,{title:"Comportamenti integrati",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx(i.p,{children:`Il banner è renderizzato come elemento section con aria-labelledby collegato al titolo, quindi
viene esposto come regione con nome.`})}),e.jsx("li",{children:e.jsx(i.p,{children:`Il titolo è renderizzato per default come paragrafo (p) e non compare nella navigazione per
titoli delle tecnologie assistive. Con slotProps.title.component si può renderizzare un altro
elemento (span, h1–h6), ad esempio h2, scegliendo il livello coerente con la pagina.`})}),e.jsx("li",{children:"Gli attributi aria-* e data-* passati al componente vengono applicati alla section."})]})}),e.jsx(t,{title:"Prop non disponibili",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"aria-labelledby"})," sul banner: viene sempre sovrascritto con l’id del titolo."]})}),e.jsx("li",{children:e.jsxs(i.p,{children:[e.jsx("strong",{children:"Etichetta accessibile della CTA"}),`: non è possibile passare un aria-label
dedicato; il nome è sempre composto da titolo e label.`]})})]})}),e.jsx(t,{title:"Focus da tastiera",children:e.jsx(i.p,{children:"Il pulsante di chiusura mostra un outline blu di 2px quando riceve il focus da tastiera."})}),e.jsx(t,{title:"Area cliccabile",children:e.jsx(i.p,{children:"Il pulsante di chiusura mantiene un’area cliccabile minima di 24×24px."})}),e.jsx(t,{title:"Esempio accessibile",children:e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-tsx",children:`<MIBanner
  title="Nuovo servizio disponibile"
  message="Da oggi puoi pagare gli avvisi direttamente dall’app."
  closeAriaLabel="Chiudi il banner"
  onClose={handleClose}
  cta={{
    label: 'Scopri di più',
    href: 'https://www.pagopa.it',
    target: '_blank',
  }}
/>
`})})})]})]})}function ne(o={}){const{wrapper:i}={...s(),...o.components};return i?e.jsx(i,{...o,children:e.jsx(l,{...o})}):l(o)}export{ne as default};
