import{j as e,i as M,B as b}from"./iframe-D7RuA6ZW.js";import{M as y}from"./MIChip-BMmHu50y.js";import{M as n}from"./MISingleDropdownItem-C1gAOO8j.js";import{c as D}from"./createSvgIcon-BTc70NhU.js";import{T as s}from"./Typography-CPGotXUI.js";import{L as C}from"./LocationOn-0NLQBLuh.js";import{v as T}from"./visuallyHidden-Dan1xhjv.js";import{A as R}from"./AccountBalance-B5MmjBji.js";const A=D(e.jsx("path",{d:"M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7"}),"MyLocation"),P=400,r=({children:o,multiple:t=!1})=>e.jsx(b,{component:"ul",role:"listbox","aria-label":"Enti disponibili","aria-multiselectable":t||void 0,sx:{listStyle:"none",m:0,p:0,width:272},children:o}),a=()=>e.jsxs(b,{component:"span",sx:T,children:["."," "]}),g=o=>({color:o.palette.text.secondary,fontSize:o.typography.pxToRem(14),fontWeight:o.typography.fontWeightRegular,lineHeight:o.typography.pxToRem(20),overflowWrap:"anywhere"}),j=(o,t,f)=>e.jsxs(e.Fragment,{children:[o,f&&t.length>0&&e.jsxs(e.Fragment,{children:[e.jsx(a,{}),e.jsx(s,{component:"span",sx:g,children:t})]})]}),h=o=>{if(o==="location")return e.jsx(C,{sx:t=>({color:t.colors.neutral.grey[300],fontSize:16})});if(o==="institution")return e.jsx(b,{component:"span",sx:t=>({alignItems:"center",backgroundColor:t.colors.neutral.grey[50],borderRadius:1,color:t.colors.neutral.grey[300],display:"inline-flex",height:32,justifyContent:"center",width:32}),children:e.jsx(R,{fontSize:"small"})})},S=e.jsxs(e.Fragment,{children:[e.jsx(a,{}),e.jsx(y,{label:"Da verificare",color:"warning",component:"span"})]}),W={title:"MI Components/MISingleDropdownItem",component:n,tags:["!dev"],args:{value:"roma",centralSlot:null,label:"Comune di Roma",description:"Amministrazione comunale",leftContent:"location",showDescription:!0,showChip:!0,selected:!1,disabled:!1},argTypes:{value:{control:"text",description:"Valore associato all’opzione di MISelect."},label:{control:"text",description:"Testo principale mostrato nello slot centrale."},description:{control:"text",description:"Descrizione secondaria mostrata nello slot centrale."},leftContent:{options:["location","institution","none"],control:"radio",description:"Contenuto visuale mostrato a sinistra."},showDescription:{control:"boolean",description:"Controllo Storybook: mostra o nasconde la descrizione."},showChip:{control:"boolean",description:"Controllo Storybook: mostra o nasconde il chip di stato."},selected:{control:"boolean",description:"Applica lo stato selezionato supportato dal componente."},disabled:{control:"boolean",description:"Disabilita l’opzione."},centralSlot:{control:!1,table:{disable:!0}},leftSlot:{control:!1,table:{disable:!0}},rightSlot:{control:!1,table:{disable:!0}},sx:{control:!1,table:{disable:!0}}},parameters:{controls:{include:["label","value","description","leftContent","showDescription","showChip","selected","disabled"]},chromatic:{viewports:M.filter(o=>o<=P)}},render:({value:o,label:t,description:f,leftContent:I,showDescription:z,showChip:w,selected:v,disabled:L})=>e.jsx(r,{children:e.jsx(n,{value:o,role:"option","aria-selected":!!v,centralSlot:j(t,f,z),leftSlot:h(I),rightSlot:w?S:void 0,selected:v,disabled:L})})},l={},i={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{children:e.jsx(n,{value:"roma",role:"option","aria-selected":!1,centralSlot:e.jsxs(e.Fragment,{children:[e.jsx(s,{component:"span",variant:"subtitle1",children:"Comune di Roma"}),e.jsx(a,{}),e.jsx(s,{component:"span",sx:g,children:"Amministrazione comunale"})]}),leftSlot:e.jsx(C,{sx:o=>({alignSelf:"flex-start",color:o.colors.neutral.grey[300],fontSize:16})}),rightSlot:S})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{children:e.jsx(n,{value:"pagopa",role:"option","aria-selected":!1,centralSlot:j("PagoPA","Servizi di pagamento",!0),leftSlot:h("institution"),rightSlot:S})})},p={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{children:e.jsx(n,{value:"location",role:"option","aria-selected":!1,centralSlot:e.jsx(s,{component:"span",sx:o=>({color:o.colors.blue[500],fontSize:o.typography.pxToRem(16),fontWeight:o.typography.fontWeightMedium,lineHeight:o.typography.pxToRem(22)}),children:"Vai alla posizione"}),rightSlot:e.jsx(A,{"aria-hidden":"true",sx:o=>({color:o.colors.blue[500],fontSize:24})})})})},d={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{multiple:!0,children:e.jsx(n,{value:"roma",role:"option","aria-selected":!0,centralSlot:e.jsxs(e.Fragment,{children:["Comune di Roma",e.jsx(a,{}),e.jsx(s,{component:"span",sx:g,children:"Amministrazione comunale"}),e.jsx(a,{}),e.jsx(y,{label:"Da verificare",color:"warning",component:"span",sx:{alignSelf:"flex-start"}})]}),leftSlot:h("location"),selected:!0,sx:{alignItems:"flex-start"}})})},m={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{multiple:!0,children:e.jsx(n,{value:"services",role:"option","aria-selected":!0,centralSlot:e.jsxs(e.Fragment,{children:["Servizi digitali",e.jsx(a,{}),e.jsx(s,{component:"span",sx:g,children:"Servizi per il cittadino"}),e.jsx(a,{}),e.jsx(y,{label:"Da verificare",color:"warning",component:"span",sx:{alignSelf:"flex-start"}})]}),selected:!0,sx:{alignItems:"flex-start",paddingLeft:6}})})},u={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{children:e.jsx(n,{value:"roma",role:"option","aria-selected":!1,centralSlot:"Comune di Roma"})})},x={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{children:e.jsx(n,{value:"roma",role:"option","aria-selected":!1,centralSlot:j("Comune di Roma","Amministrazione comunale",!0),leftSlot:h("location"),rightSlot:S,disabled:!0})})},F=["Playground","Default","Product","CallToActionAppearance","Selected","SecondLevel","Minimal","Disabled"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox>
      <MISingleDropdownItem value="roma" role="option" aria-selected={false} centralSlot={<>
            <Typography component="span" variant="subtitle1">
              Comune di Roma
            </Typography>
            <Pause />
            <Typography component="span" sx={descriptionSx}>
              Amministrazione comunale
            </Typography>
          </>} leftSlot={<LocationOnIcon sx={theme => ({
      alignSelf: 'flex-start',
      color: theme.colors.neutral.grey[300],
      fontSize: 16
    })} />} rightSlot={warningChip} />
    </Listbox>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox>
      <MISingleDropdownItem value="pagopa" role="option" aria-selected={false} centralSlot={createCentralContent('PagoPA', 'Servizi di pagamento', true)} leftSlot={createLeftContent('institution')} rightSlot={warningChip} />
    </Listbox>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox>
      <MISingleDropdownItem value="location" role="option" aria-selected={false} centralSlot={<Typography component="span" sx={theme => ({
      color: theme.colors.blue[500],
      fontSize: theme.typography.pxToRem(16),
      fontWeight: theme.typography.fontWeightMedium,
      lineHeight: theme.typography.pxToRem(22)
    })}>
            Vai alla posizione
          </Typography>} rightSlot={<MyLocationIcon aria-hidden="true" sx={theme => ({
      color: theme.colors.blue[500],
      fontSize: 24
    })} />} />
    </Listbox>
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox multiple>
      <MISingleDropdownItem value="roma" role="option" aria-selected centralSlot={<>
            Comune di Roma
            <Pause />
            <Typography component="span" sx={descriptionSx}>
              Amministrazione comunale
            </Typography>
            <Pause />
            <MIChip label="Da verificare" color="warning" component="span" sx={{
        alignSelf: 'flex-start'
      }} />
          </>} leftSlot={createLeftContent('location')} selected sx={{
      alignItems: 'flex-start'
    }} />
    </Listbox>
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox multiple>
      <MISingleDropdownItem value="services" role="option" aria-selected centralSlot={<>
            Servizi digitali
            <Pause />
            <Typography component="span" sx={descriptionSx}>
              Servizi per il cittadino
            </Typography>
            <Pause />
            <MIChip label="Da verificare" color="warning" component="span" sx={{
        alignSelf: 'flex-start'
      }} />
          </>} selected sx={{
      alignItems: 'flex-start',
      paddingLeft: 6
    }} />
    </Listbox>
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox>
      <MISingleDropdownItem value="roma" role="option" aria-selected={false} centralSlot="Comune di Roma" />
    </Listbox>
}`,...u.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Listbox>
      <MISingleDropdownItem value="roma" role="option" aria-selected={false} centralSlot={createCentralContent('Comune di Roma', 'Amministrazione comunale', true)} leftSlot={createLeftContent('location')} rightSlot={warningChip} disabled />
    </Listbox>
}`,...x.parameters?.docs?.source}}};const G=Object.freeze(Object.defineProperty({__proto__:null,CallToActionAppearance:p,Default:i,Disabled:x,Minimal:u,Playground:l,Product:c,SecondLevel:m,Selected:d,__namedExportsOrder:F,default:W},Symbol.toStringTag,{value:"Module"}));export{p as C,i as D,G as M,c as P,d as S,u as a,m as b,x as c};
