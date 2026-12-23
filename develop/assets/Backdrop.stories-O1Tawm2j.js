import{r as p,j as o}from"./iframe-D7RuA6ZW.js";import{B as r}from"./Backdrop-BB-uJw-1.js";import{B as c}from"./Button-DHn3kzSu.js";import{T as i}from"./Typography-CPGotXUI.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-C2gqk_Ig.js";import"./styled-CPSjko9M.js";import"./useTheme-C-fkZCYo.js";import"./utils-B4WTGrDJ.js";import"./TransitionGroupContext-Hy1C7ILg.js";import"./index-BbMtYcZg.js";import"./index-DHstggbw.js";import"./useForkRef-BdpTxZGh.js";import"./getReactElementRef-ly4xnINW.js";import"./ButtonBase-Bz-F4ubN.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
