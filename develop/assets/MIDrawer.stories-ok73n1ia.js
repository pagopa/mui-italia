import{j as e,i as W,r as E,B as I}from"./iframe-n6CvlZUU.js";import{M as Z}from"./MIAlert-gHhvNpj0.js";import{a as m}from"./MIButton-DM9ym7V_.js";import{M as c}from"./MIDrawer-0ctqBcHL.js";import{M as G}from"./MISelect-34wbP2y9.js";import{M as z}from"./MITextField-CqnpvS_8.js";import{I as T}from"./MIFlag-B53kRYpT.js";import{S as F}from"./Stack-BO4-rC6y.js";import{I as B}from"./InputAdornment-CdFiDWPr.js";import{S as _}from"./Search--pJZuBr-.js";import{T as s}from"./Typography--ap4tru1.js";import{L as q}from"./Link-CjyHWCQJ.js";import{R as J}from"./RadioGroup-CGmqZVf0.js";import{F as V}from"./FormControlLabel-CLBR7XPb.js";import{R as K}from"./Radio-DzoZzh33.js";import{C as Q}from"./Checkbox-CBPJYlpr.js";const a=()=>{},L=()=>e.jsxs(F,{spacing:2,children:[e.jsx(s,{color:"text.secondary",children:"Per inviare una notifica digitale devi prima indicare il domicilio digitale del destinatario. Se non lo conosci, la piattaforma lo cerca nei registri pubblici."}),e.jsx(s,{color:"text.secondary",children:"Puoi modificare il domicilio fino all'invio della notifica: dopo l'invio le modifiche non sono più possibili."}),e.jsx(s,{children:e.jsx(q,{href:"#manuale",fontWeight:600,children:"Dubbi? Vai al manuale"})})]}),k=({title:r,rows:n})=>e.jsxs(I,{children:[e.jsx(s,{component:"h3",sx:{m:0,mb:1,color:"text.secondary",fontSize:"0.875rem",fontWeight:600},children:r}),e.jsx(I,{component:"dl",sx:{m:0,"& > div + div":{borderTop:"1px solid",borderColor:"divider"}},children:n.map(({label:t,value:p})=>e.jsxs(I,{sx:{py:1.5},children:[e.jsx(s,{component:"dt",sx:{color:"text.secondary",fontSize:"0.875rem"},children:t}),e.jsx(s,{component:"dd",sx:{m:0,fontWeight:600},children:p})]},t))})]}),H=()=>e.jsxs(F,{spacing:4,children:[e.jsx(Z,{severity:"info",title:"Servizio in aggiornamento",children:"Alcuni dati potrebbero non essere aggiornati fino a domani."}),e.jsx(k,{title:"Dati del servizio",rows:[{label:"Nome del servizio",value:"Pagamento della TARI"},{label:"Codice",value:"TARI-2026"},{label:"Stato",value:"Attivo"},{label:"Data di attivazione",value:"12/03/2026"}]}),e.jsx(k,{title:"Ente erogatore",rows:[{label:"Denominazione",value:"Comune di Milano"},{label:"Codice fiscale",value:"01199250158"},{label:"Indirizzo PEC",value:"protocollo@pec.comune.milano.it"}]}),e.jsx(k,{title:"Referente",rows:[{label:"Nome e cognome",value:"Mario Rossi"},{label:"Email",value:"mario.rossi@comune.milano.it"},{label:"Telefono",value:"02 1234 5678"}]})]}),P=[{name:"Comune di Milano",fiscalCode:"01199250158"},{name:"Comune di Roma",fiscalCode:"02438750586"},{name:"Comune di Napoli",fiscalCode:"80014890638"},{name:"Comune di Torino",fiscalCode:"00514490010"},{name:"Comune di Bologna",fiscalCode:"01232710374"}],U=()=>{const[r,n]=E.useState([]),t=r.length===P.length,p=o=>n(i=>i.includes(o)?i.filter(X=>X!==o):[...i,o]);return e.jsxs(e.Fragment,{children:[e.jsxs(F,{spacing:2,alignItems:"flex-start",children:[e.jsx(z,{label:"Cerca ente",fullWidth:!0,InputProps:{startAdornment:e.jsx(B,{position:"start",children:e.jsx(_,{})})}}),e.jsx(m,{variant:"text",size:"small",onClick:()=>n(t?[]:P.map(({name:o})=>o)),children:t?"Deseleziona tutto":"Seleziona tutto"})]}),e.jsx(I,{component:"ul","aria-label":"Enti trovati",sx:{mt:2,mb:0,mx:-3,p:0,listStyle:"none"},children:P.map(({name:o,fiscalCode:i})=>e.jsx(I,{component:"li",sx:{px:3,py:1,borderBottom:"1px solid",borderColor:"divider"},children:e.jsx(V,{sx:{m:0,width:"100%",justifyContent:"space-between"},labelPlacement:"start",control:e.jsx(Q,{checked:r.includes(o),onChange:()=>p(o)}),label:e.jsxs("span",{children:[e.jsx(s,{component:"span",display:"block",fontWeight:600,children:o}),e.jsx(s,{component:"span",display:"block",variant:"body2",color:"text.secondary",children:i})]})})},o))})]})},O=()=>{const[r,n]=E.useState("all");return e.jsxs(F,{spacing:3,children:[e.jsx(z,{label:"Cerca codice fiscale",fullWidth:!0,InputProps:{startAdornment:e.jsx(B,{position:"start",children:e.jsx(_,{})})}}),e.jsx(z,{label:"Dal",type:"date",fullWidth:!0,InputLabelProps:{shrink:!0}}),e.jsx(z,{label:"Al",type:"date",fullWidth:!0,InputLabelProps:{shrink:!0}}),e.jsx(G,{fullWidth:!0,label:"Stato",value:r,onChange:t=>n(t.target.value),options:[{value:"all",label:"Tutti gli stati"},{value:"delivered",label:"Consegnata"},{value:"read",label:"Letta"},{value:"cancelled",label:"Annullata"}]})]})},R=["Data crescente","Data decrescente","Richiedente (A-Z)","Richiedente (Z-A)","Stato"],N=()=>e.jsx(J,{"aria-label":"Criterio di ordinamento",defaultValue:R[1],children:R.map(r=>e.jsx(V,{value:r,control:e.jsx(K,{}),label:r},r))}),l=({openLabel:r="Apri il drawer",renderActions:n,...t})=>{const[p,o]=E.useState(!1),i=()=>o(!1);return e.jsxs(e.Fragment,{children:[e.jsx(m,{onClick:()=>o(!0),children:r}),e.jsx(c,{...t,open:p,onClose:i,actions:n?.(i)})]})},d=r=>function(t){return e.jsx(m,{onClick:t,children:r})},M=r=>e.jsxs(e.Fragment,{children:[e.jsx(m,{onClick:r,children:"Filtra"}),e.jsx(m,{variant:"text",onClick:r,children:"Annulla filtri"})]}),Y={none:void 0,primary:d("Conferma"),primaryAndSecondary:r=>e.jsxs(e.Fragment,{children:[e.jsx(m,{onClick:r,children:"Conferma"}),e.jsx(m,{variant:"text",onClick:r,children:"Annulla"})]})},$={title:"MI Components/MIDrawer",component:c,tags:["!dev"],parameters:{layout:"padded",theme:"next",chromatic:{disableSnapshot:!0},controls:{include:["title","description","anchor","actionsOption","withPictogram"]}},args:{title:"Titolo del drawer",description:"Testo di supporto breve, letto dagli screen reader all’apertura.",anchor:"right",actionsOption:"primaryAndSecondary",withPictogram:!1},argTypes:{open:{control:!1},onClose:{control:!1},children:{control:!1},title:{control:{type:"text"},description:"Titolo del drawer (h2), sempre visibile. È il nome accessibile del dialog.",table:{category:"MIDrawer",type:{summary:"ReactNode"}}},description:{control:{type:"text"},description:"Testo breve sotto il titolo, letto dagli screen reader all’apertura. Solo testo: un testo con link va nel contenuto.",table:{category:"MIDrawer",type:{summary:"string"}}},anchor:{options:["right","left"],control:{type:"radio"},description:"Lato del pannello da 640px in su; usa left solo per necessità specifiche. Sotto 640px il drawer è sempre un pannello dal basso.",table:{category:"MIDrawer",defaultValue:{summary:"right"}}},actionsOption:{options:["none","primary","primaryAndSecondary"],control:{type:"radio"},description:"Preset Storybook per la prop actions.",table:{category:"Storybook controls"}},withPictogram:{control:{type:"boolean"},description:"Preset Storybook per la prop pictogram (IllusMIFlag).",table:{category:"Storybook controls"}}},render:({title:r,description:n,anchor:t,actionsOption:p="none",withPictogram:o})=>e.jsx(l,{title:r,description:n,anchor:t,pictogram:o?e.jsx(T,{}):void 0,renderActions:Y[p],children:e.jsx(L,{})})},g={},h={parameters:{controls:{disable:!0}},render:()=>e.jsx(l,{openLabel:"Apri Editorial",title:"Domicilio digitale",pictogram:e.jsx(T,{}),renderActions:d("Ho capito"),children:e.jsx(L,{})})},x={parameters:{controls:{disable:!0}},render:()=>e.jsx(l,{openLabel:"Apri Service detail",title:"Dettaglio del servizio",description:"Dati del servizio e dell’ente che lo eroga.",renderActions:d("Modifica"),children:e.jsx(H,{})})},b={parameters:{controls:{disable:!0}},render:()=>e.jsx(l,{openLabel:"Apri Search",title:"Aggiungi enti",description:"Cerca gli enti da aggiungere al gruppo e selezionali.",renderActions:d("Aggiungi"),children:e.jsx(U,{})})},f={parameters:{controls:{disable:!0}},render:()=>e.jsx(l,{openLabel:"Apri Filters",title:"Filtra",renderActions:M,children:e.jsx(O,{})})},j={parameters:{controls:{disable:!0}},render:()=>e.jsx(l,{openLabel:"Apri Sort",title:"Ordina",renderActions:d("Ordina"),children:e.jsx(N,{})})},D={parameters:{controls:{disable:!0}},render:()=>e.jsxs(F,{direction:"row",spacing:2,children:[e.jsx(l,{openLabel:"Da destra (default)",title:"Filtra",renderActions:M,children:e.jsx(O,{})}),e.jsx(l,{openLabel:"Da sinistra",title:"Filtra",anchor:"left",renderActions:M,children:e.jsx(O,{})})]})},u=(r=W)=>({controls:{disable:!0},chromatic:{disableSnapshot:!1,viewports:r}}),C={name:"Open: Filters (breakpoint)",parameters:u(),render:()=>e.jsx(c,{open:!0,onClose:a,title:"Filtra",actions:M(a),children:e.jsx(O,{})})},S={name:"Open: contenuto lungo",parameters:u(),render:()=>e.jsx(c,{open:!0,onClose:a,title:"Dettaglio del servizio",description:"Dati del servizio e dell’ente che lo eroga.",actions:d("Modifica")(a),children:e.jsx(H,{})})},A={name:"Open: contenuto corto",parameters:u(),render:()=>e.jsx(c,{open:!0,onClose:a,title:"Ordina",actions:d("Ordina")(a),children:e.jsx(N,{})})},v={name:"Open: Editorial (pittogramma)",parameters:u(),render:()=>e.jsx(c,{open:!0,onClose:a,title:"Domicilio digitale",pictogram:e.jsx(T,{}),actions:d("Ho capito")(a),children:e.jsx(L,{})})},y={name:"Open: da sinistra",parameters:u(W.filter(r=>r>=640)),render:()=>e.jsx(c,{open:!0,onClose:a,title:"Filtra",anchor:"left",actions:M(a),children:e.jsx(O,{})})},w={name:"Open: titolo lungo, senza bottoni",parameters:u([375,1200]),render:()=>e.jsx(c,{open:!0,onClose:a,title:"Informazioni sul trattamento dei dati personali per il servizio di notifiche digitali",description:"Il titolo va a capo e la X resta in alto a destra.",children:e.jsx(L,{})})},ee=["Playground","Editorial","ServiceDetail","Search","Filters","Sort","Anchors","OpenFilters","OpenLongContent","OpenShortContent","OpenEditorial","OpenLeft","OpenLongTitleWithoutActions"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DrawerDemo openLabel="Apri Editorial" title="Domicilio digitale" pictogram={<IllusMIFlag />} renderActions={primaryAction('Ho capito')}>
      <EditorialContent />
    </DrawerDemo>
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DrawerDemo openLabel="Apri Service detail" title="Dettaglio del servizio" description="Dati del servizio e dell’ente che lo eroga." renderActions={primaryAction('Modifica')}>
      <ServiceDetailContent />
    </DrawerDemo>
}`,...x.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DrawerDemo openLabel="Apri Search" title="Aggiungi enti" description="Cerca gli enti da aggiungere al gruppo e selezionali." renderActions={primaryAction('Aggiungi')}>
      <SearchContent />
    </DrawerDemo>
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DrawerDemo openLabel="Apri Filters" title="Filtra" renderActions={filtersActions}>
      <FiltersContent />
    </DrawerDemo>
}`,...f.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DrawerDemo openLabel="Apri Sort" title="Ordina" renderActions={primaryAction('Ordina')}>
      <SortContent />
    </DrawerDemo>
}`,...j.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack direction="row" spacing={2}>
      <DrawerDemo openLabel="Da destra (default)" title="Filtra" renderActions={filtersActions}>
        <FiltersContent />
      </DrawerDemo>
      <DrawerDemo openLabel="Da sinistra" title="Filtra" anchor="left" renderActions={filtersActions}>
        <FiltersContent />
      </DrawerDemo>
    </Stack>
}`,...D.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Open: Filters (breakpoint)',
  parameters: snapshotParameters(),
  render: () => <MIDrawer open onClose={noop} title="Filtra" actions={filtersActions(noop)}>
      <FiltersContent />
    </MIDrawer>
}`,...C.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Open: contenuto lungo',
  parameters: snapshotParameters(),
  render: () => <MIDrawer open onClose={noop} title="Dettaglio del servizio" description="Dati del servizio e dell’ente che lo eroga." actions={primaryAction('Modifica')(noop)}>
      <ServiceDetailContent />
    </MIDrawer>
}`,...S.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Open: contenuto corto',
  parameters: snapshotParameters(),
  render: () => <MIDrawer open onClose={noop} title="Ordina" actions={primaryAction('Ordina')(noop)}>
      <SortContent />
    </MIDrawer>
}`,...A.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Open: Editorial (pittogramma)',
  parameters: snapshotParameters(),
  render: () => <MIDrawer open onClose={noop} title="Domicilio digitale" pictogram={<IllusMIFlag />} actions={primaryAction('Ho capito')(noop)}>
      <EditorialContent />
    </MIDrawer>
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Open: da sinistra',
  parameters: snapshotParameters(breakpointsChromaticValues.filter(width => width >= 640)),
  render: () => <MIDrawer open onClose={noop} title="Filtra" anchor="left" actions={filtersActions(noop)}>
      <FiltersContent />
    </MIDrawer>
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Open: titolo lungo, senza bottoni',
  parameters: snapshotParameters([375, 1200]),
  render: () => <MIDrawer open onClose={noop} title="Informazioni sul trattamento dei dati personali per il servizio di notifiche digitali" description="Il titolo va a capo e la X resta in alto a destra.">
      <EditorialContent />
    </MIDrawer>
}`,...w.parameters?.docs?.source}}};const be=Object.freeze(Object.defineProperty({__proto__:null,Anchors:D,Editorial:h,Filters:f,OpenEditorial:v,OpenFilters:C,OpenLeft:y,OpenLongContent:S,OpenLongTitleWithoutActions:w,OpenShortContent:A,Playground:g,Search:b,ServiceDetail:x,Sort:j,__namedExportsOrder:ee,default:$},Symbol.toStringTag,{value:"Module"}));export{D as A,h as E,f as F,be as M,x as S,b as a,j as b};
