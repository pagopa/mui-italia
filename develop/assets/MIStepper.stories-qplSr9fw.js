import{j as a}from"./iframe-BVLpe14g.js";import{M as o}from"./MIStepper-D4eSPXRD.js";import"./preload-helper-PPVm8Dsz.js";import"./useTheme-DnqPpJig.js";import"./styled-BiWrk-OW.js";import"./Stack-CkpI1YJx.js";import"./createStack-C-R3GxUN.js";import"./useThemeProps-CgJHIWYa.js";import"./DefaultPropsProvider-DPSQB2GH.js";import"./CircularProgress-snAXVv2F.js";import"./Typography-C6sOAg0Q.js";import"./Stepper-BWT7GTld.js";import"./createSvgIcon-DbsIMFv5.js";import"./SvgIcon-jNX6RmMs.js";const x={title:"MI Components/MIStepper"},p=[{label:"Personal data"},{label:"Review"},{label:"Confirmation"}],e={render:()=>a.jsx(o,{steps:p,activeStep:0})},r={render:()=>a.jsx(o,{steps:p,activeStep:1})},t={render:()=>a.jsx(o,{steps:p,activeStep:2})},s={render:()=>a.jsx(o,{activeStep:1,steps:[{label:"Insert personal and contact information"},{label:"Review all entered information before submitting"},{label:"Confirm and complete the wizard flow"}]})},w=["FirstStep","MiddleStep","LastStep","LongLabels"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
