import{j as a}from"./iframe-BfVVco0E.js";import{M as o}from"./MIStepper-CtTOQ_HP.js";import"./preload-helper-PPVm8Dsz.js";import"./useTheme-D8zc91wb.js";import"./styled-D-t4xGf_.js";import"./Stack-8WVV86JU.js";import"./createStack-B1NQRQ_J.js";import"./useThemeProps-Bqx9In78.js";import"./DefaultPropsProvider-B0gdtbPP.js";import"./CircularProgress-Cygwbh9Z.js";import"./Typography-CJwczME4.js";import"./Stepper-BMFGjaVg.js";import"./createSvgIcon-EVK6DBc7.js";import"./SvgIcon-BhUg7r2U.js";const x={title:"MI Components/MIStepper"},p=[{label:"Personal data"},{label:"Review"},{label:"Confirmation"}],e={render:()=>a.jsx(o,{steps:p,activeStep:0})},r={render:()=>a.jsx(o,{steps:p,activeStep:1})},t={render:()=>a.jsx(o,{steps:p,activeStep:2})},s={render:()=>a.jsx(o,{activeStep:1,steps:[{label:"Insert personal and contact information"},{label:"Review all entered information before submitting"},{label:"Confirm and complete the wizard flow"}]})},w=["FirstStep","MiddleStep","LastStep","LongLabels"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <MIStepper steps={steps} activeStep={0} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <MIStepper steps={steps} activeStep={1} />
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <MIStepper steps={steps} activeStep={2} />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <MIStepper activeStep={1} steps={[{
    label: 'Insert personal and contact information'
  }, {
    label: 'Review all entered information before submitting'
  }, {
    label: 'Confirm and complete the wizard flow'
  }]} />
}`,...s.parameters?.docs?.source}}};export{e as FirstStep,t as LastStep,s as LongLabels,r as MiddleStep,w as __namedExportsOrder,x as default};
