import{r as p,j as o}from"./iframe-n6CvlZUU.js";import{B as r}from"./Backdrop-BzZXk5Is.js";import{B as c}from"./Button-uRwDj4gM.js";import{T as i}from"./Typography--ap4tru1.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DBj3H9hO.js";import"./styled-Cy8jgEn9.js";import"./useTheme-DpkdsCyX.js";import"./utils-Ctr4INVZ.js";import"./TransitionGroupContext-BC9J4Ky7.js";import"./index-Cmt3vnE5.js";import"./index-DitWAbrC.js";import"./useForkRef-DwhitwAw.js";import"./getReactElementRef-BquhVAMD.js";import"./ButtonBase-CNF6fwCC.js";const S={title:"MUI Components/Feedback/Backdrop",component:r},e=()=>{const[n,t]=p.useState(!1),a=()=>{t(!1)},s=()=>{t(!n)};return o.jsxs(o.Fragment,{children:[o.jsx(c,{variant:"contained",onClick:s,children:"Show backdrop"}),o.jsx(r,{open:n,onClick:a,children:o.jsx(i,{color:"white",variant:"h3",children:"Click/Tap to close"})})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const v=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
