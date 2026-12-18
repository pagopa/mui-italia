import{r as p,j as o}from"./iframe-D9pxADbJ.js";import{B as r}from"./Backdrop-BLMpbeB0.js";import{B as c}from"./Button-De2W_bVt.js";import{T as i}from"./Typography-D8pN5Yip.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-CzXC1c2t.js";import"./styled-CpHobJMs.js";import"./useTheme-psN3S_3B.js";import"./utils-DT1KH41N.js";import"./TransitionGroupContext-CHiUu4h9.js";import"./index-BLjSblg7.js";import"./index-DdBRZq04.js";import"./useForkRef-C2GSIsxp.js";import"./getReactElementRef-DpAuYUPP.js";import"./ButtonBase-DAMnZjr2.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
