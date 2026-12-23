import{j as a}from"./iframe-BPY6-S37.js";import{M as o}from"./MIStepper-DYZ5mL5O.js";import"./preload-helper-PPVm8Dsz.js";import"./useTheme-DH5f4YVv.js";import"./styled-DvBN27HO.js";import"./Stack-b3jMPiIj.js";import"./createStack-9_X1rFCP.js";import"./useThemeProps-DzA_L_ie.js";import"./DefaultPropsProvider-DnlnNX0j.js";import"./CircularProgress-k1m5hZ5n.js";import"./Typography-Bo149GVM.js";import"./Stepper-mxOwAKWJ.js";import"./createSvgIcon-D-vm7bUI.js";import"./SvgIcon-D5LVN1gT.js";const x={title:"MI Components/MIStepper"},p=[{label:"Personal data"},{label:"Review"},{label:"Confirmation"}],e={render:()=>a.jsx(o,{steps:p,activeStep:0})},r={render:()=>a.jsx(o,{steps:p,activeStep:1})},t={render:()=>a.jsx(o,{steps:p,activeStep:2})},s={render:()=>a.jsx(o,{activeStep:1,steps:[{label:"Insert personal and contact information"},{label:"Review all entered information before submitting"},{label:"Confirm and complete the wizard flow"}]})},w=["FirstStep","MiddleStep","LastStep","LongLabels"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
