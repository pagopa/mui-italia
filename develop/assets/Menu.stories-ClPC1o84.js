import{r as c,j as n}from"./iframe-BPY6-S37.js";import{M as a}from"./Menu-Dogyu3s6.js";import{B as p}from"./Button-DFhv7L5O.js";import{M as t}from"./MenuItem-BuV0-DAw.js";import{L as u}from"./ListItemIcon-Mt0RlpnE.js";import{A as d}from"./AddCircleRounded-Dg70Kjb8.js";import{L as h}from"./ListItemText-I7QA0zTX.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DnlnNX0j.js";import"./styled-DvBN27HO.js";import"./useSlotProps-DKCH7qbE.js";import"./resolveComponentProps-CSYTbNUe.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-C8Qp_XOb.js";import"./Paper-Bp55REZ7.js";import"./Grow-BmJWUKxy.js";import"./useTheme-DH5f4YVv.js";import"./utils-TY3Oh3Oh.js";import"./TransitionGroupContext-DEiGDx1m.js";import"./index-BXmBLOgw.js";import"./index-Cg3S06nV.js";import"./getReactElementRef-43Gm-YkW.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-BwlXJn-y.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DmrJIbxE.js";import"./Backdrop-ELHPStET.js";import"./List-C4O-1s3W.js";import"./ListContext-IGIph_G0.js";import"./ButtonBase-BaD8Cx8h.js";import"./listItemIconClasses-ynouxYHz.js";import"./listItemTextClasses-DypgQaAQ.js";import"./dividerClasses-Bztvste-.js";import"./createSvgIcon-D-vm7bUI.js";import"./SvgIcon-D5LVN1gT.js";import"./Typography-Bo149GVM.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
