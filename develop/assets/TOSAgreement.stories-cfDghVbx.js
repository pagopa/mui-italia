import{i as a,j as o}from"./iframe-BPY6-S37.js";import{T as t}from"./TOSAgreement-BBtP8psI.js";import{F as c}from"./FormControlLabel-CnwDKI0x.js";import{S as l}from"./Switch-qQvqIS7n.js";import{T as m}from"./Typography-Bo149GVM.js";import{L as r}from"./Link-CfwcvuH9.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-b3jMPiIj.js";import"./styled-DvBN27HO.js";import"./createStack-9_X1rFCP.js";import"./useThemeProps-DzA_L_ie.js";import"./DefaultPropsProvider-DnlnNX0j.js";import"./Button-DFhv7L5O.js";import"./ButtonBase-BaD8Cx8h.js";import"./TransitionGroupContext-DEiGDx1m.js";import"./useForkRef-C8Qp_XOb.js";import"./useFormControl-jpjZxaIt.js";import"./SwitchBase-BVi5FfF8.js";import"./useControlled-DJBwcjO0.js";const A={title:"Components/TOSAgreement",component:t,parameters:{chromatic:{viewports:a}},args:{productName:"MUI Italia",description:"Prima di entrare, leggi e accetta l’Informativa Privacy e i Termini e condizioni d’uso. Potrai consultarli di nuovo quando vuoi: li trovi sempre in fondo alla pagina.",confirmBtnLabel:"Accedi",confirmBtnError:!1},argTypes:{productName:{control:"text"},description:{control:"text"},titleComponent:{name:"Title tag",description:"HTML tag used for the title",options:["h1","h2","h3","h4","h5","h6"],control:{type:"select"},table:{defaultValue:{summary:"h1"}}},sx:{table:{disable:!0}},confirmBtnDisabled:{options:[!0,!1],control:{type:"boolean"}},confirmBtnLabel:{control:"text"},confirmBtnError:{options:[!0,!1],control:{type:"boolean"}}}},e=n=>{const i=o.jsxs(m,{color:"text.secondary",children:["Dichiaro di aver letto e accettato l’",o.jsx(r,{underline:"hover",href:"#",children:"Informativa Privacy"})," ","e i"," ",o.jsx(r,{underline:"hover",href:"#",children:"Termini e condizioni d’uso"})," ","di MUI Italia"]});return o.jsx(t,{...n,onConfirm:()=>console.log("Confermato"),children:o.jsx(c,{control:o.jsx(l,{sx:{margin:2},name:"accepted"}),label:i})})},O=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => {
  const SwitchLabel = <Typography color="text.secondary">
      Dichiaro di aver letto e accettato l’
      <Link underline="hover" href="#">
        Informativa Privacy
      </Link>{' '}
      e i{' '}
      <Link underline="hover" href="#">
        Termini e condizioni d’uso
      </Link>{' '}
      di MUI Italia
    </Typography>;
  return <TOSAgreement {...args} onConfirm={() => console.log('Confermato')}>
      <FormControlLabel control={<Switch sx={{
      margin: 2
    }} name="accepted" />} label={SwitchLabel} />
    </TOSAgreement>;
}`,...e.parameters?.docs?.source}}};export{e as Default,O as __namedExportsOrder,A as default};
