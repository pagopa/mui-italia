import{r as p,j as o}from"./iframe-BREf07pz.js";import{B as r}from"./Backdrop-CHH5-f-U.js";import{B as c}from"./Button-CuJo2TTm.js";import{T as i}from"./Typography-ByVHoKa1.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DL85ws2r.js";import"./styled-BJT9i4lO.js";import"./useTheme-BODp77i7.js";import"./utils-DDXo3WAg.js";import"./TransitionGroupContext-BW8753zm.js";import"./index-DYptoobN.js";import"./index-DxJoronK.js";import"./useForkRef-B_dpxx_m.js";import"./getReactElementRef-U0aIA1n4.js";import"./ButtonBase-DQS_DJDX.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
