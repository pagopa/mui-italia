import{j as a}from"./iframe-Bf4sUc16.js";import{M as o}from"./MIStepper-6GrV4bps.js";import"./preload-helper-PPVm8Dsz.js";import"./useTheme-CecFN-Yk.js";import"./styled-BoBES9fg.js";import"./Stack-B8ql8dgs.js";import"./createStack-C9YfbZNN.js";import"./useThemeProps-Bo0AhRqs.js";import"./DefaultPropsProvider-BV3t2K6a.js";import"./CircularProgress-ZyI9pmuV.js";import"./Typography-DwZ4Pd5Q.js";import"./Stepper-CsX1K07H.js";import"./createSvgIcon-QrJ2GZPi.js";import"./SvgIcon-DFqVkfns.js";const x={title:"MI Components/MIStepper"},p=[{label:"Personal data"},{label:"Review"},{label:"Confirmation"}],e={render:()=>a.jsx(o,{steps:p,activeStep:0})},r={render:()=>a.jsx(o,{steps:p,activeStep:1})},t={render:()=>a.jsx(o,{steps:p,activeStep:2})},s={render:()=>a.jsx(o,{activeStep:1,steps:[{label:"Insert personal and contact information"},{label:"Review all entered information before submitting"},{label:"Confirm and complete the wizard flow"}]})},w=["FirstStep","MiddleStep","LastStep","LongLabels"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
