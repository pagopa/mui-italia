import{r as c,j as n}from"./iframe-C9QLQE5L.js";import{M as a}from"./Menu-BXi3oWu_.js";import{B as p}from"./Button-BjGXcj8j.js";import{M as t}from"./MenuItem-Hwp4OWT-.js";import{L as u}from"./ListItemIcon-CMrfC1i8.js";import{A as d}from"./AddCircleRounded-Dh6gLW6V.js";import{L as h}from"./ListItemText-xy-_Gnai.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-A8ogrnBQ.js";import"./styled-BWdhoFOS.js";import"./useSlotProps-DUDHkKCb.js";import"./resolveComponentProps-DsHmSIGP.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-BIilCzBb.js";import"./Paper-DDm_UgVW.js";import"./Grow-7_evM6E5.js";import"./useTheme-Cgdm1u5n.js";import"./utils-CQsO3Zg1.js";import"./TransitionGroupContext-BJh_5PW_.js";import"./index--0ENwKNM.js";import"./index-D2Gu7Viy.js";import"./getReactElementRef-0m-Gm3O0.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-BXBntZ_R.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-McXH_gHs.js";import"./Backdrop-Crz5Nz2k.js";import"./List-Q-iqxA5J.js";import"./ListContext-Lxl2GwEW.js";import"./ButtonBase-NZAEZ7LL.js";import"./listItemIconClasses-pVMAlXUc.js";import"./listItemTextClasses-C-Rohws0.js";import"./dividerClasses-DYP_4R4v.js";import"./createSvgIcon-Deb2KAWD.js";import"./SvgIcon-CEFlps1a.js";import"./Typography-B5hoEpRd.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
