import{r as p,j as o}from"./iframe-DGFkJhfE.js";import{B as r}from"./Backdrop-D6aQSG3f.js";import{B as c}from"./Button-BxITLRiG.js";import{T as i}from"./Typography-CGMt1jxl.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DuIoK-Qf.js";import"./styled-C90VEp9A.js";import"./useTheme-qK5_Ekhd.js";import"./utils-CvVM0mJE.js";import"./TransitionGroupContext-DuzFKmJr.js";import"./index-DMQEAvjn.js";import"./index-Bzf-WZE-.js";import"./useForkRef-BExS_xlt.js";import"./getReactElementRef-BFnh0O1O.js";import"./ButtonBase-Cn1hmYqE.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
