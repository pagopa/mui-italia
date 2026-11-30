import{i as a,j as o}from"./iframe-DSElS9NY.js";import{T as t}from"./TOSAgreement-BRcDUpIK.js";import{F as c}from"./FormControlLabel-DjEj1MW-.js";import{S as m}from"./Switch-CDfq4AWC.js";import{T as s}from"./Typography-BySAkSQa.js";import{L as e}from"./Link-D3nF8elk.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-BcYMAwXT.js";import"./styled-Bpemqx6S.js";import"./createStack-ByP207Sy.js";import"./useThemeProps-JsqAWxAr.js";import"./DefaultPropsProvider-sqfhFIlA.js";import"./Button-BHLxU3m_.js";import"./ButtonBase-SCHAK-eB.js";import"./TransitionGroupContext-CfQqSlPr.js";import"./useForkRef-B_HpscDV.js";import"./useFormControl-VYcGAvuG.js";import"./SwitchBase-B8DAq_eB.js";import"./useControlled-Bb61Oo5M.js";const A={title:"Components/TOSAgreement",component:t,parameters:{chromatic:{viewports:a}},args:{productName:"MUI Italia",description:"Prima di entrare, leggi e accetta l’Informativa Privacy e i Termini e condizioni d’uso. Potrai consultarli di nuovo quando vuoi: li trovi sempre in fondo alla pagina.",confirmBtnLabel:"Accedi",confirmBtnError:!1},argTypes:{productName:{control:"text"},description:{control:"text"},sx:{table:{disable:!0}},confirmBtnDisabled:{options:[!0,!1],control:{type:"boolean"}},confirmBtnLabel:{control:"text"},confirmBtnError:{options:[!0,!1],control:{type:"boolean"}}}},r=n=>{const i=o.jsxs(s,{color:"text.secondary",children:["Dichiaro di aver letto e accettato l’",o.jsx(e,{underline:"hover",href:"#",children:"Informativa Privacy"})," ","e i"," ",o.jsx(e,{underline:"hover",href:"#",children:"Termini e condizioni d’uso"})," ","di MUI Italia"]});return o.jsx(t,{...n,onConfirm:()=>console.log("Confermato"),children:o.jsx(c,{control:o.jsx(m,{sx:{margin:2},name:"accepted"}),label:i})})},O=["Default"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`args => {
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
