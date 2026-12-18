import{r as p,j as o}from"./iframe-Bf4sUc16.js";import{B as r}from"./Backdrop-B0SVIszx.js";import{B as c}from"./Button-p4Aox7-l.js";import{T as i}from"./Typography-DwZ4Pd5Q.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-BV3t2K6a.js";import"./styled-BoBES9fg.js";import"./useTheme-CecFN-Yk.js";import"./utils-SQDjWJPv.js";import"./TransitionGroupContext-Rl2pVCQx.js";import"./index-DmuiKXgf.js";import"./index-BRMra3D3.js";import"./useForkRef-CaYqQnbK.js";import"./getReactElementRef-DjPVIwGM.js";import"./ButtonBase-CNB47EbU.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
