import{r as p,j as o}from"./iframe-BD5rYopZ.js";import{B as r}from"./Backdrop-BZrm1mQ0.js";import{B as c}from"./Button-BGLE-5IJ.js";import{T as i}from"./Typography-sUEf7kgU.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-xkxqmp7p.js";import"./styled-jv3iL8k4.js";import"./useTheme-BDokK8gC.js";import"./utils-v9eLGMSH.js";import"./TransitionGroupContext-Bd6LeAoe.js";import"./index-2iHzPKxO.js";import"./index-Cw4ek6Zv.js";import"./useForkRef-C6xiNbhx.js";import"./ButtonBase-C3Qc18Wp.js";const O={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const S=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const handleToggle = () => {
    setOpen(!open);
  };
  return <>
      <Button variant="contained" onClick={handleToggle}>
        Show backdrop
      </Button>
      <Backdrop open={open} onClick={handleClose}>
        <Typography color="white" variant="h3">
          Click/Tap to close
        </Typography>
      </Backdrop>
    </>;
}`,...e.parameters?.docs?.source}}};export{e as Default,S as __namedExportsOrder,O as default};
