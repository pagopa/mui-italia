import{r as c,j as n}from"./iframe-BD5rYopZ.js";import{M as a}from"./Menu-_Pgr8yhf.js";import{B as p}from"./Button-BGLE-5IJ.js";import{M as t}from"./MenuItem-C26gyJ2C.js";import{L as u}from"./ListItemIcon-B16_vCcI.js";import{A as d}from"./AddCircleRounded-BygQh1sa.js";import{L as h}from"./ListItemText-DE1KugA7.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-xkxqmp7p.js";import"./styled-jv3iL8k4.js";import"./useSlotProps-DcA5Jkch.js";import"./resolveComponentProps-CUsvH1jm.js";import"./isHostComponent-DVu5iVWx.js";import"./useForkRef-C6xiNbhx.js";import"./Paper-Bt5u-1T_.js";import"./Grow-cLLqFTvf.js";import"./useTheme-BDokK8gC.js";import"./utils-v9eLGMSH.js";import"./TransitionGroupContext-Bd6LeAoe.js";import"./index-2iHzPKxO.js";import"./index-Cw4ek6Zv.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Bx0KjHJ2.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B1Z7d0TD.js";import"./Backdrop-BZrm1mQ0.js";import"./List-NMIEkRBx.js";import"./ButtonBase-C3Qc18Wp.js";import"./listItemIconClasses-Ko_eA3HW.js";import"./listItemTextClasses-BEJxiGus.js";import"./dividerClasses-BGMzNSG8.js";import"./createSvgIcon-B7c3TSV8.js";import"./SvgIcon-CBbjyQPq.js";import"./Typography-sUEf7kgU.js";const Y={title:"MUI Components/Navigation/Menu",component:a},e=()=>{const[i,s]=c.useState(null),r=!!i,l=m=>{s(m.currentTarget)},o=()=>{s(null)};return n.jsxs(n.Fragment,{children:[n.jsx(p,{variant:"contained",id:"basic-button","aria-controls":r?"basic-menu":void 0,"aria-haspopup":"true","aria-expanded":r?"true":void 0,onClick:l,children:"Action Menu"}),n.jsxs(a,{id:"basic-menu",anchorEl:i,open:r,onClose:o,MenuListProps:{"aria-labelledby":"basic-button"},children:[n.jsx(t,{onClick:o,children:"A very looooong item"}),n.jsx(t,{onClick:o,children:"A normal one"}),n.jsx(t,{onClick:o,children:"Short"}),n.jsxs(t,{onClick:o,children:[n.jsx(u,{children:n.jsx(d,{fontSize:"inherit"})}),n.jsx(h,{children:"With icon"})]})]})]})};e.parameters={controls:{hideNoControlsWarning:!0}};const Z=["Default"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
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
}`,...e.parameters?.docs?.source}}};export{e as Default,Z as __namedExportsOrder,Y as default};
