import{i as a,j as o}from"./iframe-BREf07pz.js";import{T as t}from"./TOSAgreement-WemoaSQx.js";import{F as c}from"./FormControlLabel-CkhhVwax.js";import{S as m}from"./Switch-COiwTxp4.js";import{T as s}from"./Typography-ByVHoKa1.js";import{L as e}from"./Link-Ap2d9WW1.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-C8PmSZTW.js";import"./styled-BJT9i4lO.js";import"./createStack-ClEncYh_.js";import"./useThemeProps-DVGNsU04.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./Button-CuJo2TTm.js";import"./ButtonBase-DQS_DJDX.js";import"./TransitionGroupContext-BW8753zm.js";import"./useForkRef-B_dpxx_m.js";import"./useFormControl-D5B_zJlq.js";import"./SwitchBase-I1uFKTl0.js";import"./useControlled-CZizp924.js";const A={title:"Components/TOSAgreement",component:t,parameters:{chromatic:{viewports:a}},args:{productName:"MUI Italia",description:"Prima di entrare, leggi e accetta l’Informativa Privacy e i Termini e condizioni d’uso. Potrai consultarli di nuovo quando vuoi: li trovi sempre in fondo alla pagina.",confirmBtnLabel:"Accedi",confirmBtnError:!1},argTypes:{productName:{control:"text"},description:{control:"text"},sx:{table:{disable:!0}},confirmBtnDisabled:{options:[!0,!1],control:{type:"boolean"}},confirmBtnLabel:{control:"text"},confirmBtnError:{options:[!0,!1],control:{type:"boolean"}}}},r=n=>{const i=o.jsxs(s,{color:"text.secondary",children:["Dichiaro di aver letto e accettato l’",o.jsx(e,{underline:"hover",href:"#",children:"Informativa Privacy"})," ","e i"," ",o.jsx(e,{underline:"hover",href:"#",children:"Termini e condizioni d’uso"})," ","di MUI Italia"]});return o.jsx(t,{...n,onConfirm:()=>console.log("Confermato"),children:o.jsx(c,{control:o.jsx(m,{sx:{margin:2},name:"accepted"}),label:i})})},O=["Default"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`args => {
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
}`,...r.parameters?.docs?.source}}};export{r as Default,O as __namedExportsOrder,A as default};
