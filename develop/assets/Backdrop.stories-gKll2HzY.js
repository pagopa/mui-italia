import{r as p,j as o}from"./iframe-Bs7VbT2X.js";import{B as r}from"./Backdrop-COYymR2X.js";import{B as c}from"./Button-QQNuyc0i.js";import{T as i}from"./Typography-DssH4QmB.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-BF9uH3u0.js";import"./styled-C8AOIT-r.js";import"./useTheme-B_oqDkg0.js";import"./utils-D49_jxe3.js";import"./TransitionGroupContext-BjwZr_Ip.js";import"./index-D1VdqO0Q.js";import"./index-Dqy6KV6J.js";import"./useForkRef-DHnlOtlO.js";import"./getReactElementRef-Um6AsQNq.js";import"./ButtonBase-DYGoF98o.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
