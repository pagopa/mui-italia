import{r as c,j as n}from"./iframe-n6CvlZUU.js";import{M as a}from"./Menu-CJrgTQjw.js";import{B as p}from"./Button-uRwDj4gM.js";import{M as t}from"./MenuItem-D6XNfRdM.js";import{L as u}from"./ListItemIcon-CL-psaJi.js";import{A as d}from"./AddCircleRounded-DdrCpP5E.js";import{L as h}from"./ListItemText-gyqOBzOV.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DBj3H9hO.js";import"./styled-Cy8jgEn9.js";import"./useSlotProps-B3VsiTWw.js";import"./resolveComponentProps-VnDI81XX.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-DwhitwAw.js";import"./Paper-3ITdJxDs.js";import"./Grow-CrkEFCV3.js";import"./useTheme-DpkdsCyX.js";import"./utils-Ctr4INVZ.js";import"./TransitionGroupContext-BC9J4Ky7.js";import"./index-Cmt3vnE5.js";import"./index-DitWAbrC.js";import"./getReactElementRef-BquhVAMD.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-BKXvlQzb.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-uXP-PwI-.js";import"./Backdrop-BzZXk5Is.js";import"./List-82zfHGy6.js";import"./ListContext-Doe_TO98.js";import"./ButtonBase-CNF6fwCC.js";import"./listItemIconClasses-BKUeQfqJ.js";import"./listItemTextClasses-CQig6Twd.js";import"./dividerClasses-zHQHJ4s3.js";import"./createSvgIcon-CztBmTj7.js";import"./SvgIcon-cnXBaKr6.js";import"./Typography--ap4tru1.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return <>
      <Button variant="contained" id="basic-button" aria-controls={open ? 'basic-menu' : undefined} aria-haspopup="true" aria-expanded={open ? 'true' : undefined} onClick={handleClick}>
        Action Menu
      </Button>
      <Menu id="basic-menu" anchorEl={anchorEl} open={open} onClose={handleClose} MenuListProps={{
      'aria-labelledby': 'basic-button'
    }}>
        <MenuItem onClick={handleClose}>A very looooong item</MenuItem>
        <MenuItem onClick={handleClose}>A normal one</MenuItem>
        <MenuItem onClick={handleClose}>Short</MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <AddCircleRoundedIcon fontSize="inherit" />
          </ListItemIcon>
          <ListItemText>With icon</ListItemText>
        </MenuItem>
      </Menu>
    </>;
}`,...e.parameters?.docs?.source}}};export{e as Default,nn as __namedExportsOrder,$ as default};
