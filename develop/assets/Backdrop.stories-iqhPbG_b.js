import{r as p,j as o}from"./iframe-VnlSrvq-.js";import{B as r}from"./Backdrop-C4f4d5ZP.js";import{B as c}from"./Button-CsFprjpy.js";import{T as i}from"./Typography-BDT2ukpo.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-iAkn49De.js";import"./styled-Xbfdm94r.js";import"./useTheme-D2po3ChE.js";import"./utils-ClcWNZ2x.js";import"./TransitionGroupContext-EFK55Jy4.js";import"./index-CRGqJ3_K.js";import"./index-DGr2SMnO.js";import"./useForkRef-CvZZpyha.js";import"./getReactElementRef-DkQ_LtjG.js";import"./ButtonBase-BtgNYsMX.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
