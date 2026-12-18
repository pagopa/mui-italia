import{j as e}from"./iframe-D9pxADbJ.js";import{u as s,M as r,T as t,P as c,b as d}from"./blocks-D3GMOnkg.js";import{O as p}from"./Overview-0gVbki-1.js";import{S as l,a}from"./SubSection-DVyrF5DD.js";import{M as x}from"./MISkipLink.stories-CHi_xIjd.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./Box-CReVYp4g.js";import"./Typography-D8pN5Yip.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./styled-CpHobJMs.js";import"./MISkipLink-B7MXooEz.js";function o(i){const n={code:"code",p:"p",pre:"pre",...s(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:x}),`
`,e.jsx(t,{}),`
`,e.jsx(p,{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"MISkipLink"}),` è il link "Vai al contenuto principale": permette a chi usa la
tastiera o un lettore di schermo di saltare i blocchi ripetuti della pagina (header, menu) e
arrivare direttamente al contenuto. Il link è nascosto visivamente e compare solo quando riceve il
focus.`]})}),`
`,e.jsxs(l,{title:"Playground",description:"Premi Tab dentro l'anteprima per far comparire il link, poi Invio per spostare il focus sul contenuto principale.",children:[e.jsx(c,{}),e.jsx(d,{})]}),`
`,e.jsxs(l,{title:"Integrazione",children:[e.jsx(a,{title:"Posizione nella pagina",children:e.jsxs(n.p,{children:["Il link deve essere il ",e.jsx("strong",{children:"primo elemento focusabile"}),` della pagina, prima
dell'header e del menu: è il primo elemento raggiunto con il tasto Tab.`]})}),e.jsxs(a,{title:"Elemento di destinazione",children:[e.jsxs(n.p,{children:["Il link porta al tag ",e.jsx("code",{children:"main"}),` della pagina: non serve aggiungere un id. La pagina deve
avere un solo `,e.jsx("code",{children:"main"})," visibile: quelli nascosti con ",e.jsx("code",{children:"hidden"}),` (anche da un elemento
che li contiene) vengono saltati. Senza `,e.jsx("code",{children:"main"}),` il link non sposta il focus e scrive un
errore in console.`]}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<>
  <MISkipLink />
  <Header />
  <main>...</main>
</>
`})})]}),e.jsxs(a,{title:"Testo tradotto",children:[e.jsxs(n.p,{children:[`Il testo di default è in italiano. Nelle pagine in altre lingue va passato il testo tradotto
con la prop `,e.jsx("code",{children:"label"}),"."]}),e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<MISkipLink label={t('skip-to-main-content')} />
`})})]})]}),`
`,e.jsx(l,{title:"Props",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("code",{children:"label"}),": testo del link, nella lingua della pagina. Default"," ",`
`,e.jsx("code",{children:"Vai al contenuto principale"}),"."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Le altre props vengono passate all'elemento ",e.jsx("code",{children:"a"}),"."]})})]})}),`
`,e.jsx(l,{title:"Comportamento da tastiera",children:e.jsxs("ul",{children:[e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"Tab"})," dall'inizio della pagina: il link compare in alto a sinistra."]})}),e.jsx("li",{children:e.jsxs(n.p,{children:[e.jsx("strong",{children:"Invio"}),": il focus si sposta sul ",e.jsx("code",{children:"main"}),` e la pagina scorre fino a
lui. Il Tab successivo parte dal contenuto.`]})}),e.jsx("li",{children:e.jsxs(n.p,{children:["Il ",e.jsx("code",{children:"main"})," riceve ",e.jsx("code",{children:'tabindex="-1"'}),`: prende il focus dal link ma non entra
nell'ordine di Tab. Se ha già un `,e.jsx("code",{children:"tabindex"}),", non viene modificato."]})}),e.jsx("li",{children:"Testi lunghi o ingranditi vanno a capo invece di uscire dallo schermo."})]})})]})}function L(i={}){const{wrapper:n}={...s(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(o,{...i})}):o(i)}export{L as default};
