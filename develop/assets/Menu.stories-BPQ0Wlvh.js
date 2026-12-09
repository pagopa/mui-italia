import{r as c,j as n}from"./iframe-DIHOV0GC.js";import{M as a}from"./Menu-C_Pj-8bq.js";import{B as p}from"./Button-B9MLrfbZ.js";import{M as t}from"./MenuItem-o-PJ_mm2.js";import{L as u}from"./ListItemIcon-npm-Wqs2.js";import{A as d}from"./AddCircleRounded-CYgwJlwo.js";import{L as h}from"./ListItemText-BaYawE4y.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-q0GwYWai.js";import"./styled-DW0FEVlA.js";import"./useSlotProps-DcyGKnHc.js";import"./resolveComponentProps-D79eC0MU.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-BjvSjovb.js";import"./Paper-BKXUuCQW.js";import"./Grow-BGEmZzpR.js";import"./useTheme-oGtc6zOk.js";import"./utils-CkGVsfez.js";import"./TransitionGroupContext-s7j4oZgl.js";import"./index-miEkeBt2.js";import"./index-CO45u6-S.js";import"./getReactElementRef-BQg48kvD.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-DXeaCT9I.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-P_JkFD15.js";import"./Backdrop-CZ_g80d3.js";import"./List-cDzrRFHb.js";import"./ListContext-UkO41itm.js";import"./ButtonBase-75B4wEw4.js";import"./listItemIconClasses-C5k4ilHQ.js";import"./listItemTextClasses-BXEW-LGe.js";import"./dividerClasses-CbTNsDq5.js";import"./createSvgIcon-DKhjW1Lo.js";import"./SvgIcon-CPqGf4BP.js";import"./Typography-CMgltH5G.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
