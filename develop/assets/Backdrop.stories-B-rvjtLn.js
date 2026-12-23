import{r as p,j as o}from"./iframe-BVLpe14g.js";import{B as r}from"./Backdrop-Wc6w6XN1.js";import{B as c}from"./Button-CRU6r8Iu.js";import{T as i}from"./Typography-C6sOAg0Q.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DPSQB2GH.js";import"./styled-BiWrk-OW.js";import"./useTheme-DnqPpJig.js";import"./utils-DXaDSjpS.js";import"./TransitionGroupContext-DXITDZwL.js";import"./index-BXq0gsfZ.js";import"./index-DB9AFyhZ.js";import"./useForkRef-C2lsCeob.js";import"./getReactElementRef-BHfZmxda.js";import"./ButtonBase-BOUa1cbC.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
