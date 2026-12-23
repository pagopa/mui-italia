import{r as p,j as o}from"./iframe-BPY6-S37.js";import{B as r}from"./Backdrop-ELHPStET.js";import{B as c}from"./Button-DFhv7L5O.js";import{T as i}from"./Typography-Bo149GVM.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DnlnNX0j.js";import"./styled-DvBN27HO.js";import"./useTheme-DH5f4YVv.js";import"./utils-TY3Oh3Oh.js";import"./TransitionGroupContext-DEiGDx1m.js";import"./index-BXmBLOgw.js";import"./index-Cg3S06nV.js";import"./useForkRef-C8Qp_XOb.js";import"./getReactElementRef-43Gm-YkW.js";import"./ButtonBase-BaD8Cx8h.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
}`,...e.parameters?.docs?.source}}};export{e as Default,v as __namedExportsOrder,S as default};
