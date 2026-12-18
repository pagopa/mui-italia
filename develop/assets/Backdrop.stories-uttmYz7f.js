import{r as p,j as o}from"./iframe-CeLBc0dz.js";import{B as r}from"./Backdrop-DNNS4VWw.js";import{B as c}from"./Button-3fJH-hpF.js";import{T as i}from"./Typography-WFZKSqDx.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-D0IZ1265.js";import"./styled-B_jG8kcf.js";import"./useTheme-CaOESCDr.js";import"./utils-BoZLusqV.js";import"./TransitionGroupContext-CExS26Lz.js";import"./index-rWhz5kQQ.js";import"./index-TZKews21.js";import"./useForkRef-X3VYGZ_7.js";import"./getReactElementRef-DxMP1eWb.js";import"./ButtonBase-l2IHp_OA.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
