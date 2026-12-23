import{i as a,j as o}from"./iframe-D7RuA6ZW.js";import{T as t}from"./TOSAgreement-Cl5Ry6WK.js";import{F as c}from"./FormControlLabel-BX9HFRhC.js";import{S as l}from"./Switch-AnIJ8Mfn.js";import{T as m}from"./Typography-CPGotXUI.js";import{L as r}from"./Link-Bu01Fk5d.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-B8Y3zaak.js";import"./styled-CPSjko9M.js";import"./createStack-xgQjejiI.js";import"./useThemeProps-CNxceYd5.js";import"./DefaultPropsProvider-C2gqk_Ig.js";import"./Button-DHn3kzSu.js";import"./ButtonBase-Bz-F4ubN.js";import"./TransitionGroupContext-Hy1C7ILg.js";import"./useForkRef-BdpTxZGh.js";import"./useFormControl-CUMqz97n.js";import"./SwitchBase-CMLpSmT8.js";import"./useControlled-Cu2sIp7Z.js";const A={title:"Components/TOSAgreement",component:t,parameters:{chromatic:{viewports:a}},args:{productName:"MUI Italia",description:"Prima di entrare, leggi e accetta l’Informativa Privacy e i Termini e condizioni d’uso. Potrai consultarli di nuovo quando vuoi: li trovi sempre in fondo alla pagina.",confirmBtnLabel:"Accedi",confirmBtnError:!1},argTypes:{productName:{control:"text"},description:{control:"text"},titleComponent:{name:"Title tag",description:"HTML tag used for the title",options:["h1","h2","h3","h4","h5","h6"],control:{type:"select"},table:{defaultValue:{summary:"h1"}}},sx:{table:{disable:!0}},confirmBtnDisabled:{options:[!0,!1],control:{type:"boolean"}},confirmBtnLabel:{control:"text"},confirmBtnError:{options:[!0,!1],control:{type:"boolean"}}}},e=n=>{const i=o.jsxs(m,{color:"text.secondary",children:["Dichiaro di aver letto e accettato l’",o.jsx(r,{underline:"hover",href:"#",children:"Informativa Privacy"})," ","e i"," ",o.jsx(r,{underline:"hover",href:"#",children:"Termini e condizioni d’uso"})," ","di MUI Italia"]});return o.jsx(t,{...n,onConfirm:()=>console.log("Confermato"),children:o.jsx(c,{control:o.jsx(l,{sx:{margin:2},name:"accepted"}),label:i})})},O=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => {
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
