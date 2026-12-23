import{r as c,j as n}from"./iframe-BVLpe14g.js";import{M as a}from"./Menu-D6XAXoiv.js";import{B as p}from"./Button-CRU6r8Iu.js";import{M as t}from"./MenuItem-m_GlY2nR.js";import{L as u}from"./ListItemIcon-BPGQerlD.js";import{A as d}from"./AddCircleRounded-DXxEaIiI.js";import{L as h}from"./ListItemText-wKINhIMh.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-DPSQB2GH.js";import"./styled-BiWrk-OW.js";import"./useSlotProps-BFV3fHso.js";import"./resolveComponentProps-BwNPjRxA.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-C2lsCeob.js";import"./Paper-C284kg8F.js";import"./Grow-4z6dkkk-.js";import"./useTheme-DnqPpJig.js";import"./utils-DXaDSjpS.js";import"./TransitionGroupContext-DXITDZwL.js";import"./index-BXq0gsfZ.js";import"./index-DB9AFyhZ.js";import"./getReactElementRef-BHfZmxda.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-AaoVWx0z.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-CA4JDm9z.js";import"./Backdrop-Wc6w6XN1.js";import"./List-DQ3VLETG.js";import"./ListContext-knwcnSon.js";import"./ButtonBase-BOUa1cbC.js";import"./listItemIconClasses-6pFCZtz6.js";import"./listItemTextClasses-CWGy-Y3x.js";import"./dividerClasses-CLayClB2.js";import"./createSvgIcon-DbsIMFv5.js";import"./SvgIcon-jNX6RmMs.js";import"./Typography-C6sOAg0Q.js";const $={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const nn=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
