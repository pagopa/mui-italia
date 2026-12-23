import{i as a,j as o}from"./iframe-n6CvlZUU.js";import{T as t}from"./TOSAgreement-Ds768_yc.js";import{F as c}from"./FormControlLabel-CLBR7XPb.js";import{S as l}from"./Switch-D_M4GqiZ.js";import{T as m}from"./Typography--ap4tru1.js";import{L as r}from"./Link-CjyHWCQJ.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-BO4-rC6y.js";import"./styled-Cy8jgEn9.js";import"./createStack-D2gR9O7W.js";import"./useThemeProps-BCrwJpR9.js";import"./DefaultPropsProvider-DBj3H9hO.js";import"./Button-uRwDj4gM.js";import"./ButtonBase-CNF6fwCC.js";import"./TransitionGroupContext-BC9J4Ky7.js";import"./useForkRef-DwhitwAw.js";import"./useFormControl-B37e5IQQ.js";import"./SwitchBase-0B9PU87W.js";import"./useControlled-Dv7P1dPk.js";const A={title:"Components/TOSAgreement",component:t,parameters:{chromatic:{viewports:a}},args:{productName:"MUI Italia",description:"Prima di entrare, leggi e accetta l’Informativa Privacy e i Termini e condizioni d’uso. Potrai consultarli di nuovo quando vuoi: li trovi sempre in fondo alla pagina.",confirmBtnLabel:"Accedi",confirmBtnError:!1},argTypes:{productName:{control:"text"},description:{control:"text"},titleComponent:{name:"Title tag",description:"HTML tag used for the title",options:["h1","h2","h3","h4","h5","h6"],control:{type:"select"},table:{defaultValue:{summary:"h1"}}},sx:{table:{disable:!0}},confirmBtnDisabled:{options:[!0,!1],control:{type:"boolean"}},confirmBtnLabel:{control:"text"},confirmBtnError:{options:[!0,!1],control:{type:"boolean"}}}},e=n=>{const i=o.jsxs(m,{color:"text.secondary",children:["Dichiaro di aver letto e accettato l’",o.jsx(r,{underline:"hover",href:"#",children:"Informativa Privacy"})," ","e i"," ",o.jsx(r,{underline:"hover",href:"#",children:"Termini e condizioni d’uso"})," ","di MUI Italia"]});return o.jsx(t,{...n,onConfirm:()=>console.log("Confermato"),children:o.jsx(c,{control:o.jsx(l,{sx:{margin:2},name:"accepted"}),label:i})})},O=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => {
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
