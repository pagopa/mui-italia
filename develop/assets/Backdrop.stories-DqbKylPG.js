import{r as p,j as o}from"./iframe-18mgCAb3.js";import{B as r}from"./Backdrop-DAwG6fmk.js";import{B as c}from"./Button-DVEzB4aR.js";import{T as i}from"./Typography-CJbBVUsV.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-itoBdKzZ.js";import"./styled-LkaxCA4K.js";import"./useTheme-Daa5grhA.js";import"./utils-D0rlmCnL.js";import"./TransitionGroupContext-8W-v9GuN.js";import"./index-CIxvp5jk.js";import"./index-DD6bBjzj.js";import"./useForkRef-CR2utiFE.js";import"./getReactElementRef-C0GHrBW4.js";import"./ButtonBase-bJTeJ2M1.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
