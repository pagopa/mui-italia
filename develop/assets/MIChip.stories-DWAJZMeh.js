import{j as e}from"./iframe-n6CvlZUU.js";import{M as r}from"./MIChip-DZ-wraSu.js";import{S as d}from"./Stack-BO4-rC6y.js";const L=["default","warning","error","success","highlight","neutral","info"],g=()=>{console.info("You clicked the delete icon.")},C={title:"MI Components/MIChip",component:r,parameters:{layout:"centered",controls:{include:["label","color","variant","wrapLabel","aria-label","deleteIconAriaLabel","deletable"]}},args:{label:"Consegnata",color:"default",variant:"filled",wrapLabel:!1,"aria-label":"Clicca per cancellare",deletable:!1},argTypes:{label:{control:{type:"text"},table:{type:{summary:"string"}},description:"Testo visualizzato all’interno del chip."},color:{options:["default","warning","error","success","highlight","neutral","info"],control:{type:"radio"},table:{type:{summary:"string"},defaultValue:{summary:"default"}},description:"Colore semantico del chip. Il valore neutral è l’unico disponibile per la variante deletable."},variant:{options:["filled","outlined"],control:{type:"radio"},table:{type:{summary:"string"},defaultValue:{summary:"filled"}},description:"Variante visiva del chip."},wrapLabel:{control:{type:"boolean"},table:{type:{summary:"boolean"},defaultValue:{summary:"false"}},description:"Se attivo, le etichette lunghe vanno a capo su più righe. Altrimenti restano su una riga e vengono troncate con i puntini di sospensione."},"aria-label":{control:{type:"text"},table:{type:{summary:"string"}},description:"Aria label dell'icona di delete",if:{arg:"enableOnDelete",eq:!0}},deletable:{description:"Attiva/Disattiva il passaggio della funzione onDelete al componente",control:"boolean",if:{arg:"color",eq:"neutral"},table:{category:"Controlli Storybook"}}},render:a=>{const{deletable:o,color:p,variant:h,label:u,wrapLabel:m,"aria-label":v,deleteIconAriaLabel:y}=a;return p==="neutral"&&o?e.jsx(r,{label:u,color:"neutral",variant:"filled",wrapLabel:m,onDelete:()=>alert("Cliccato!"),"aria-label":v,deleteIconAriaLabel:y}):e.jsx(r,{label:u,color:p,variant:h,wrapLabel:m})}},f=({variant:a})=>e.jsx(d,{direction:"row",spacing:1,useFlexGap:!0,flexWrap:"wrap",children:L.map(o=>e.jsx(r,{label:o.charAt(0).toUpperCase()+o.slice(1),color:o,variant:a},`${a}-${o}`))}),n={args:{label:"Consegnata",color:"default",variant:"filled"}},t={parameters:{controls:{hideNoControlsWarning:!0},docs:{description:{story:"Panoramica dei colori disponibili nella variante filled."}}},render:()=>e.jsx(f,{variant:"filled"})},i={parameters:{controls:{hideNoControlsWarning:!0},docs:{description:{story:"Panoramica dei colori disponibili nella variante outlined."}}},render:()=>e.jsx(f,{variant:"outlined"})},l={args:{label:"Filtro attivo",color:"neutral",deletable:!0},parameters:{docs:{description:{story:"Variante deletable utile per filtri, selezioni o elementi rimovibili. In questo caso è consigliato curare l’aria-label dell’azione di rimozione."}}}},x="Pratica in attesa di verifica da parte dell’ente competente",S="Codiceidentificativopraticamoltolungosenzaspazi",b=({wrapLabel:a})=>e.jsxs(d,{spacing:1,alignItems:"flex-start",sx:{width:240},children:[e.jsx(r,{label:x,color:"highlight",wrapLabel:a}),e.jsx(r,{label:S,color:"info",wrapLabel:a}),e.jsx(r,{label:"Filtro attivo con un’etichetta molto lunga",color:"neutral",wrapLabel:a,onDelete:g,"aria-label":"Rimuovi filtro"})]}),s={parameters:{controls:{hideNoControlsWarning:!0},docs:{description:{story:"Di default le etichette lunghe restano su una riga e vengono troncate. Con wrapLabel vanno a capo all’interno del contenitore."}}},render:()=>e.jsxs(d,{direction:"row",spacing:4,alignItems:"flex-start",children:[e.jsx(b,{wrapLabel:!1}),e.jsx(b,{wrapLabel:!0})]})},c={args:{label:"Stato pratica: Consegnata",color:"neutral",onDelete:g,"aria-label":"Rimuovi filtro Stato pratica: Consegnata"},parameters:{docs:{description:{story:"Esempio con labeling accessibile esplicito per la funzione di rimozione del chip."}}}},j=["Playground","FilledVariants","OutlinedVariants","Deletable","LongLabel","Accessibility"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Consegnata',
    color: 'default',
    variant: 'filled'
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Panoramica dei colori disponibili nella variante filled.'
      }
    }
  },
  render: () => <ChipGrid variant="filled" />
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Panoramica dei colori disponibili nella variante outlined.'
      }
    }
  },
  render: () => <ChipGrid variant="outlined" />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Filtro attivo',
    color: 'neutral',
    deletable: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Variante deletable utile per filtri, selezioni o elementi rimovibili. In questo caso è consigliato curare l’aria-label dell’azione di rimozione.'
      }
    }
  }
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      hideNoControlsWarning: true
    },
    docs: {
      description: {
        story: 'Di default le etichette lunghe restano su una riga e vengono troncate. Con wrapLabel vanno a capo all’interno del contenitore.'
      }
    }
  },
  render: () => <Stack direction="row" spacing={4} alignItems="flex-start">
      <LongLabelGroup wrapLabel={false} />
      <LongLabelGroup wrapLabel />
    </Stack>
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Stato pratica: Consegnata',
    color: 'neutral',
    onDelete: handleDelete,
    'aria-label': 'Rimuovi filtro Stato pratica: Consegnata'
  },
  parameters: {
    docs: {
      description: {
        story: 'Esempio con labeling accessibile esplicito per la funzione di rimozione del chip.'
      }
    }
  }
}`,...c.parameters?.docs?.source}}};const I=Object.freeze(Object.defineProperty({__proto__:null,Accessibility:c,Deletable:l,FilledVariants:t,LongLabel:s,OutlinedVariants:i,Playground:n,__namedExportsOrder:j,default:C},Symbol.toStringTag,{value:"Module"}));export{l as D,t as F,s as L,I as M,i as O};
