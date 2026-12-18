import{r as c,j as n}from"./iframe-Bf4sUc16.js";import{M as a}from"./Menu-BUoL6eGR.js";import{B as p}from"./Button-p4Aox7-l.js";import{M as t}from"./MenuItem-5lwI20t5.js";import{L as u}from"./ListItemIcon-QL3PbFVT.js";import{A as d}from"./AddCircleRounded-BQq_KBvJ.js";import{L as h}from"./ListItemText-DdxG9lio.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-BV3t2K6a.js";import"./styled-BoBES9fg.js";import"./useSlotProps-5-sUZBkY.js";import"./resolveComponentProps-D84Y7hCg.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-CaYqQnbK.js";import"./Paper-8YKsJtD6.js";import"./Grow-DRsewDdT.js";import"./useTheme-CecFN-Yk.js";import"./utils-SQDjWJPv.js";import"./TransitionGroupContext-Rl2pVCQx.js";import"./index-DmuiKXgf.js";import"./index-BRMra3D3.js";import"./getReactElementRef-DjPVIwGM.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-D9xwEWnJ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-I9iYHEGI.js";import"./Backdrop-B0SVIszx.js";import"./List-CEDZEv5s.js";import"./ListContext-8rFnGy7C.js";import"./ButtonBase-CNB47EbU.js";import"./listItemIconClasses-JSo2DF-d.js";import"./listItemTextClasses-C2Mq-x_S.js";import"./dividerClasses-BlwJ9Yv-.js";import"./createSvgIcon-QrJ2GZPi.js";import"./SvgIcon-DFqVkfns.js";import"./Typography-DwZ4Pd5Q.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
