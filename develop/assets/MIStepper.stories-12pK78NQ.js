import{j as a}from"./iframe-n6CvlZUU.js";import{M as o}from"./MIStepper-uJXz9R3_.js";import"./preload-helper-PPVm8Dsz.js";import"./useTheme-DpkdsCyX.js";import"./styled-Cy8jgEn9.js";import"./Stack-BO4-rC6y.js";import"./createStack-D2gR9O7W.js";import"./useThemeProps-BCrwJpR9.js";import"./DefaultPropsProvider-DBj3H9hO.js";import"./CircularProgress-FKmM7in6.js";import"./Typography--ap4tru1.js";import"./Stepper-DFEHlKnF.js";import"./createSvgIcon-CztBmTj7.js";import"./SvgIcon-cnXBaKr6.js";const x={title:"MI Components/MIStepper"},p=[{label:"Personal data"},{label:"Review"},{label:"Confirmation"}],e={render:()=>a.jsx(o,{steps:p,activeStep:0})},r={render:()=>a.jsx(o,{steps:p,activeStep:1})},t={render:()=>a.jsx(o,{steps:p,activeStep:2})},s={render:()=>a.jsx(o,{activeStep:1,steps:[{label:"Insert personal and contact information"},{label:"Review all entered information before submitting"},{label:"Confirm and complete the wizard flow"}]})},w=["FirstStep","MiddleStep","LastStep","LongLabels"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
