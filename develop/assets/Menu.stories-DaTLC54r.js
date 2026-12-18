import{r as c,j as n}from"./iframe-CeLBc0dz.js";import{M as a}from"./Menu-D87dAlFy.js";import{B as p}from"./Button-3fJH-hpF.js";import{M as t}from"./MenuItem-ufCINZPK.js";import{L as u}from"./ListItemIcon-ERXeTc2_.js";import{A as d}from"./AddCircleRounded-2Jnwuyae.js";import{L as h}from"./ListItemText-DNQL6TDG.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-D0IZ1265.js";import"./styled-B_jG8kcf.js";import"./useSlotProps-C_TfYdKB.js";import"./resolveComponentProps-C8Pnp7Hf.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-X3VYGZ_7.js";import"./Paper-Chy9mrLF.js";import"./Grow-DcOi3LV6.js";import"./useTheme-CaOESCDr.js";import"./utils-BoZLusqV.js";import"./TransitionGroupContext-CExS26Lz.js";import"./index-rWhz5kQQ.js";import"./index-TZKews21.js";import"./getReactElementRef-DxMP1eWb.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-D-u87d3t.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-BocVxqeS.js";import"./Backdrop-DNNS4VWw.js";import"./List-4mmvyT-B.js";import"./ListContext-B-yeMEIW.js";import"./ButtonBase-l2IHp_OA.js";import"./listItemIconClasses-tZ1KqNSQ.js";import"./listItemTextClasses-Dz0OQCYb.js";import"./dividerClasses-ttTwdwYj.js";import"./createSvgIcon-D-CjQ6xo.js";import"./SvgIcon-BjsV9MMt.js";import"./Typography-WFZKSqDx.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
