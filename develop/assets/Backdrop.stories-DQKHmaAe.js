import{r as p,j as o}from"./iframe-DIHOV0GC.js";import{B as r}from"./Backdrop-CZ_g80d3.js";import{B as c}from"./Button-B9MLrfbZ.js";import{T as i}from"./Typography-CMgltH5G.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-q0GwYWai.js";import"./styled-DW0FEVlA.js";import"./useTheme-oGtc6zOk.js";import"./utils-CkGVsfez.js";import"./TransitionGroupContext-s7j4oZgl.js";import"./index-miEkeBt2.js";import"./index-CO45u6-S.js";import"./useForkRef-BjvSjovb.js";import"./getReactElementRef-BQg48kvD.js";import"./ButtonBase-75B4wEw4.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
