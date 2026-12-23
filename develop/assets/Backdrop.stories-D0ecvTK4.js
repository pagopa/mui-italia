import{r as p,j as o}from"./iframe-BfVVco0E.js";import{B as r}from"./Backdrop-DPFDqk5u.js";import{B as c}from"./Button-BoyhkkML.js";import{T as i}from"./Typography-CJwczME4.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-B0gdtbPP.js";import"./styled-D-t4xGf_.js";import"./useTheme-D8zc91wb.js";import"./utils-D3REeY-n.js";import"./TransitionGroupContext-CM8ir5Lc.js";import"./index-DMtZY_7U.js";import"./index-NfYBhYZS.js";import"./useForkRef-CLm3_x1C.js";import"./getReactElementRef-CZTvjMcS.js";import"./ButtonBase-ChdoeAIi.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
