import{r as c,j as n}from"./iframe-Bs7VbT2X.js";import{M as a}from"./Menu-HIgv3E7o.js";import{B as p}from"./Button-QQNuyc0i.js";import{M as t}from"./MenuItem-CcXVUflc.js";import{L as u}from"./ListItemIcon-CCt-JP6U.js";import{A as d}from"./AddCircleRounded-CUZQbjYB.js";import{L as h}from"./ListItemText-TxJ6NqJi.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-BF9uH3u0.js";import"./styled-C8AOIT-r.js";import"./useSlotProps-izgSBJYT.js";import"./resolveComponentProps-CCPI074o.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-DHnlOtlO.js";import"./Paper-CNUOoqIq.js";import"./Grow-Ckk_8I19.js";import"./useTheme-B_oqDkg0.js";import"./utils-D49_jxe3.js";import"./TransitionGroupContext-BjwZr_Ip.js";import"./index-D1VdqO0Q.js";import"./index-Dqy6KV6J.js";import"./getReactElementRef-Um6AsQNq.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-bProCluT.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-D0fJSF5e.js";import"./Backdrop-COYymR2X.js";import"./List-B7NNHwZg.js";import"./ListContext-CX69f0i8.js";import"./ButtonBase-DYGoF98o.js";import"./listItemIconClasses-K3eEuZRf.js";import"./listItemTextClasses-Cz6zqQRX.js";import"./dividerClasses-BobbTKUT.js";import"./createSvgIcon-D_Rm6Mbc.js";import"./SvgIcon-D8RX8ySJ.js";import"./Typography-DssH4QmB.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
